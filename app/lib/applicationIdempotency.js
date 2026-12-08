import fs from "fs";
import path from "path";

// In-memory cache & concurrency lock
const inFlightSubmissions = new Map();
const submittedRecords = new Set();
const submittedPayments = new Set();

const DATA_DIR = path.join(process.cwd(), ".data");
const APP_LEDGER_FILE = path.join(DATA_DIR, "submitted_applications.json");

function loadLedger() {
  try {
    if (fs.existsSync(APP_LEDGER_FILE)) {
      const raw = fs.readFileSync(APP_LEDGER_FILE, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list)) {
        for (const item of list) {
          if (item.recordId) submittedRecords.add(String(item.recordId).trim());
          if (item.paymentId) submittedPayments.add(String(item.paymentId).trim());
        }
      }
    }
  } catch (err) {
    console.warn("[applicationIdempotency] Notice loading ledger:", err.message);
  }
}
loadLedger();

function saveToDisk(entry) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    let existing = [];
    if (fs.existsSync(APP_LEDGER_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(APP_LEDGER_FILE, "utf-8"));
        if (!Array.isArray(existing)) existing = [];
      } catch (e) {
        existing = [];
      }
    }

    existing.push(entry);

    if (existing.length > 1000) {
      existing = existing.slice(-1000);
    }

    const tmpFile = `${APP_LEDGER_FILE}.${Date.now()}.${Math.random().toString(36).substring(2, 6)}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(existing, null, 2), "utf-8");
    fs.renameSync(tmpFile, APP_LEDGER_FILE);
  } catch (err) {
    console.error("[applicationIdempotency] Failed to write ledger:", err.message);
  }
}

function cleanupInFlight(keys) {
  for (const k of keys) {
    if (k) inFlightSubmissions.delete(k);
  }
}

export function isApplicationSubmitted(recordId, paymentId) {
  const cleanRec = recordId ? String(recordId).trim() : "";
  const cleanPay = paymentId ? String(paymentId).trim() : "";
  return (
    (cleanRec && submittedRecords.has(cleanRec)) ||
    (cleanPay && submittedPayments.has(cleanPay))
  );
}

/**
 * Claim processing rights for an application submission.
 * Prevents double-clicks and concurrent duplicate submissions.
 */
export async function claimApplicationSubmission({ recordId, paymentId }) {
  const cleanRecordId = recordId ? String(recordId).trim() : "";
  const cleanPaymentId = paymentId ? String(paymentId).trim() : "";

  // 1. Check if already submitted
  if (cleanRecordId && submittedRecords.has(cleanRecordId)) {
    return {
      shouldProcess: false,
      duplicate: true,
      reason: "application_already_submitted_for_record",
      recordId: cleanRecordId,
      paymentId: cleanPaymentId,
    };
  }

  if (cleanPaymentId && submittedPayments.has(cleanPaymentId)) {
    return {
      shouldProcess: false,
      duplicate: true,
      reason: "application_already_submitted_for_payment",
      recordId: cleanRecordId,
      paymentId: cleanPaymentId,
    };
  }

  // 2. Check in-flight concurrent execution
  const lockKeys = [cleanRecordId, cleanPaymentId].filter(Boolean);
  const existingInFlight = lockKeys.map((k) => inFlightSubmissions.get(k)).find(Boolean);

  if (existingInFlight) {
    console.log(`[applicationIdempotency] Concurrent submission detected for ${cleanRecordId || cleanPaymentId}. Awaiting peer resolution.`);
    try {
      await existingInFlight;
    } catch (err) {
      console.warn(`[applicationIdempotency] Peer request failed; allowing fresh claim.`);
    }

    if (cleanRecordId && submittedRecords.has(cleanRecordId)) {
      return {
        shouldProcess: false,
        duplicate: true,
        reason: "submitted_by_concurrent_peer",
        recordId: cleanRecordId,
        paymentId: cleanPaymentId,
      };
    }
  }

  // 3. Register in-flight promise
  let resolveInFlight, rejectInFlight;
  const inFlightPromise = new Promise((resolve, reject) => {
    resolveInFlight = resolve;
    rejectInFlight = reject;
  });
  inFlightPromise.catch(() => {});

  for (const k of lockKeys) {
    inFlightSubmissions.set(k, inFlightPromise);
  }

  return {
    shouldProcess: true,
    duplicate: false,
    recordId: cleanRecordId,
    paymentId: cleanPaymentId,
    release: async (success, extra = {}) => {
      try {
        if (success) {
          if (cleanRecordId) submittedRecords.add(cleanRecordId);
          if (cleanPaymentId) submittedPayments.add(cleanPaymentId);

          saveToDisk({
            recordId: cleanRecordId,
            paymentId: cleanPaymentId,
            studentName: extra.studentName || null,
            timestamp: Date.now(),
          });

          resolveInFlight({ success: true, recordId: cleanRecordId });
        } else {
          rejectInFlight(new Error("Application submission aborted"));
        }
      } finally {
        cleanupInFlight(lockKeys);
      }
    },
  };
}

