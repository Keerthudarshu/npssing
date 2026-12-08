import fs from "fs";
import path from "path";
import crypto from "crypto";
import { createRequire } from "module";

const require = createRequire(import.meta.url);

const DATA_DIR = path.join(process.cwd(), ".data");
const RESUME_DIR = path.join(DATA_DIR, "resumes");
const SQLITE_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, "npssing.db");

let pgPool = null;
let pgSchemaPromise = null;
let sqliteDb = null;

function isPostgresConfigured() {
  const url = process.env.DATABASE_URL || "";
  return Boolean(
    url &&
      (url.startsWith("postgres://") || url.startsWith("postgresql://")) &&
      !url.includes("[YOUR-")
  );
}

function getSchemaDdl(isPostgres) {
  const blobType = isPostgres ? "BYTEA" : "BLOB";
  return `
    CREATE TABLE IF NOT EXISTS registrations (
      id TEXT PRIMARY KEY,
      idempotency_key TEXT UNIQUE,
      student_name TEXT NOT NULL,
      parent_name TEXT NOT NULL,
      student_dob TEXT,
      grade TEXT,
      phone TEXT,
      email TEXT,
      source TEXT DEFAULT 'Admission Registration',
      payment_status TEXT DEFAULT 'Pending',
      payment_id TEXT,
      order_id TEXT,
      amount INTEGER DEFAULT 500,
      currency TEXT DEFAULT 'INR',
      payment_channel TEXT,
      paid_at TEXT,
      application_submitted INTEGER DEFAULT 0,
      reminder_1_sent INTEGER DEFAULT 0,
      reminder_1_at TEXT,
      reminder_2_sent INTEGER DEFAULT 0,
      reminder_2_at TEXT,
      airtable_record_id TEXT,
      status TEXT DEFAULT 'New',
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_reg_payment_status ON registrations(payment_status);
    CREATE INDEX IF NOT EXISTS idx_reg_payment_id ON registrations(payment_id);
    CREATE INDEX IF NOT EXISTS idx_reg_phone ON registrations(phone);
    CREATE INDEX IF NOT EXISTS idx_reg_created_at ON registrations(created_at DESC);

    CREATE TABLE IF NOT EXISTS applications (
      id TEXT PRIMARY KEY,
      registration_id TEXT,
      payment_id TEXT,
      full_name TEXT NOT NULL,
      dob TEXT,
      dob_words TEXT,
      class_applying TEXT,
      academic_year TEXT DEFAULT '2027-28',
      place_of_birth TEXT,
      nationality TEXT,
      religion TEXT,
      category TEXT,
      mother_tongue TEXT,
      gender TEXT,
      disability TEXT,
      learning_disability TEXT,
      student_aadhar TEXT,
      sibling_details TEXT,
      second_language TEXT,
      father_name TEXT,
      father_mobile TEXT,
      father_email TEXT,
      father_profession TEXT,
      father_position TEXT,
      father_office TEXT,
      father_address TEXT,
      father_tel TEXT,
      father_annual_income TEXT,
      father_aadhar TEXT,
      mother_name TEXT,
      mother_mobile TEXT,
      mother_email TEXT,
      mother_profession TEXT,
      mother_position TEXT,
      mother_office TEXT,
      mother_address TEXT,
      mother_tel TEXT,
      mother_annual_income TEXT,
      mother_aadhar TEXT,
      history_json TEXT,
      declaration_name TEXT,
      declaration_date TEXT,
      payload_json TEXT,
      email_sent INTEGER DEFAULT 0,
      review_status TEXT DEFAULT 'Submitted',
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_app_reg_id ON applications(registration_id);
    CREATE INDEX IF NOT EXISTS idx_app_payment_id ON applications(payment_id);
    CREATE INDEX IF NOT EXISTS idx_app_created_at ON applications(created_at DESC);

    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      ref_code TEXT,
      idempotency_key TEXT,
      parent_name TEXT NOT NULL,
      child_name TEXT,
      child_dob TEXT,
      grade TEXT,
      phone TEXT,
      email TEXT,
      message TEXT,
      source TEXT DEFAULT 'Website Enquiry',
      mobile_verified INTEGER DEFAULT 0,
      email_sent INTEGER DEFAULT 0,
      airtable_record_id TEXT,
      status TEXT DEFAULT 'New',
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_enq_phone ON enquiries(phone);
    CREATE INDEX IF NOT EXISTS idx_enq_created_at ON enquiries(created_at DESC);

    CREATE TABLE IF NOT EXISTS career_applications (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      gender TEXT,
      applying_for TEXT,
      qualification TEXT,
      experience TEXT,
      resume_filename TEXT,
      resume_mime TEXT,
      resume_size INTEGER DEFAULT 0,
      resume_path TEXT,
      resume_data ${blobType},
      email_sent INTEGER DEFAULT 0,
      status TEXT DEFAULT 'New',
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_career_created_at ON career_applications(created_at DESC);

    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      registration_id TEXT,
      order_id TEXT,
      payment_id TEXT,
      event_id TEXT,
      student_name TEXT,
      parent_name TEXT,
      grade TEXT,
      phone TEXT,
      email TEXT,
      amount INTEGER DEFAULT 500,
      currency TEXT DEFAULT 'INR',
      status TEXT DEFAULT 'created',
      channel TEXT,
      raw_payload TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_pay_order_id ON payments(order_id);
    CREATE INDEX IF NOT EXISTS idx_pay_payment_id ON payments(payment_id);
    CREATE INDEX IF NOT EXISTS idx_pay_created_at ON payments(created_at DESC);

    CREATE TABLE IF NOT EXISTS hook_logs (
      id TEXT PRIMARY KEY,
      hook_type TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT,
      recipient TEXT,
      status TEXT NOT NULL,
      details TEXT,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_hook_created_at ON hook_logs(created_at DESC);
  `;
}

function getPgPool() {
  if (pgPool) return pgPool;
  const { Pool } = require("pg");
  const connectionString = process.env.DATABASE_URL;
  const isLocal =
    connectionString.includes("localhost") || connectionString.includes("127.0.0.1");

  pgPool = new Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });
  return pgPool;
}

async function ensurePgSchema() {
  if (pgSchemaPromise) return pgSchemaPromise;
  pgSchemaPromise = (async () => {
    const pool = getPgPool();
    await pool.query(getSchemaDdl(true));
  })().catch((err) => {
    pgSchemaPromise = null;
    throw err;
  });
  return pgSchemaPromise;
}

function getSqliteDb() {
  if (sqliteDb) return sqliteDb;
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(RESUME_DIR)) {
    fs.mkdirSync(RESUME_DIR, { recursive: true });
  }
  const { DatabaseSync } = require("node:sqlite");
  const db = new DatabaseSync(SQLITE_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
    ${getSchemaDdl(false)}
  `);
  sqliteDb = db;
  return sqliteDb;
}

function toPgPlaceholders(sql) {
  let idx = 0;
  return sql.replace(/\?/g, () => `$${++idx}`);
}

async function queryAll(sql, params = []) {
  if (isPostgresConfigured()) {
    await ensurePgSchema();
    const pool = getPgPool();
    const res = await pool.query(toPgPlaceholders(sql), params);
    return res.rows;
  }
  const db = getSqliteDb();
  return db.prepare(sql).all(...params);
}

async function queryOne(sql, params = []) {
  const rows = await queryAll(sql, params);
  return rows[0] || null;
}

async function execute(sql, params = []) {
  if (isPostgresConfigured()) {
    await ensurePgSchema();
    const pool = getPgPool();
    return await pool.query(toPgPlaceholders(sql), params);
  }
  const db = getSqliteDb();
  return db.prepare(sql).run(...params);
}

export function generateId(prefix = "id") {
  return `${prefix}_${Date.now().toString(36)}_${crypto.randomBytes(4).toString("hex")}`;
}

export function nowIso() {
  return new Date().toISOString();
}

/* =========================================================
   HOOK LOGS
========================================================= */
export async function logHookEvent({
  hookType,
  entityType,
  entityId = null,
  recipient = "",
  status = "sent",
  details = "",
}) {
  try {
    const id = generateId("hook");
    await execute(
      `INSERT INTO hook_logs (id, hook_type, entity_type, entity_id, recipient, status, details, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        String(hookType || "unknown"),
        String(entityType || "unknown"),
        entityId ? String(entityId) : null,
        String(recipient || ""),
        String(status || "sent"),
        typeof details === "string" ? details : JSON.stringify(details || {}),
        nowIso(),
      ]
    );
    return id;
  } catch (err) {
    console.warn("[db] logHookEvent warning:", err.message);
    return null;
  }
}

/* =========================================================
   REGISTRATIONS
========================================================= */
export async function upsertRegistrationLead({
  id = null,
  idempotencyKey = null,
  studentName,
  parentName,
  studentDob = "N/A",
  grade = "",
  phone = "",
  email = "",
  source = "Admission Registration",
  paymentStatus = "Pending",
  paymentId = null,
  airtableRecordId = null,
}) {
  const ts = nowIso();

  if (idempotencyKey) {
    const existing = await queryOne(
      "SELECT * FROM registrations WHERE idempotency_key = ?",
      [idempotencyKey]
    );
    if (existing) {
      await execute(
        `UPDATE registrations
         SET student_name = ?, parent_name = ?, student_dob = ?, grade = ?, phone = ?, email = ?, updated_at = ?
         WHERE id = ?`,
        [
          studentName,
          parentName || "N/A",
          studentDob || "N/A",
          grade || "",
          phone || "",
          email || "",
          ts,
          existing.id,
        ]
      );
      return { record: await getRegistrationById(existing.id), isNew: false };
    }
  }

  if (id) {
    const existingById = await getRegistrationById(id);
    if (existingById) {
      await execute(
        `UPDATE registrations
         SET student_name = ?, parent_name = ?, student_dob = ?, grade = ?, phone = ?, email = ?,
             airtable_record_id = COALESCE(?, airtable_record_id), updated_at = ?
         WHERE id = ?`,
        [
          studentName,
          parentName || "N/A",
          studentDob || "N/A",
          grade || "",
          phone || "",
          email || "",
          airtableRecordId,
          ts,
          id,
        ]
      );
      return { record: await getRegistrationById(id), isNew: false };
    }
  }

  const newId = id || airtableRecordId || generateId("reg");
  await execute(
    `INSERT INTO registrations (
      id, idempotency_key, student_name, parent_name, student_dob, grade, phone, email,
      source, payment_status, payment_id, airtable_record_id, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
    [
      newId,
      idempotencyKey || null,
      studentName,
      parentName || "N/A",
      studentDob || "N/A",
      grade || "",
      phone || "",
      email || "",
      source || "Admission Registration",
      paymentStatus || "Pending",
      paymentId || null,
      airtableRecordId || null,
      ts,
      ts,
    ]
  );

  return { record: await getRegistrationById(newId), isNew: true };
}

export async function getRegistrationById(id) {
  if (!id) return null;
  return await queryOne(
    "SELECT * FROM registrations WHERE id = ? OR airtable_record_id = ?",
    [id, id]
  );
}

export async function findRegistrationByPaymentId(paymentId) {
  if (!paymentId) return null;
  return await queryOne("SELECT * FROM registrations WHERE payment_id = ?", [paymentId]);
}

export async function findPaidRegistrationByPhoneAndStudent(cleanPhone, cleanStudent) {
  if (!cleanPhone) return null;
  const rows = await queryAll(
    "SELECT * FROM registrations WHERE payment_status = 'Paid' ORDER BY created_at DESC LIMIT 25"
  );

  for (const r of rows) {
    const rowPhone = String(r.phone || "").replace(/\D/g, "").slice(-10);
    if (rowPhone !== cleanPhone) continue;
    if (!cleanStudent) return r;
    const rowStudent = String(r.student_name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    if (rowStudent === cleanStudent) return r;
  }
  return null;
}

export async function markRegistrationPaid({
  recordId = null,
  paymentId,
  orderId = null,
  channel = "razorpay",
  studentName = "N/A",
  parentName = "N/A",
  studentDob = "N/A",
  grade = "N/A",
  phone = "",
  email = "",
  amount = 500,
  airtableRecordId = null,
}) {
  const ts = nowIso();

  let target = recordId ? await getRegistrationById(recordId) : null;
  if (!target && paymentId) {
    target = await findRegistrationByPaymentId(paymentId);
  }

  if (target) {
    await execute(
      `UPDATE registrations
       SET payment_status = 'Paid',
           payment_id = ?,
           order_id = COALESCE(?, order_id),
           payment_channel = COALESCE(?, payment_channel),
           amount = ?,
           paid_at = COALESCE(paid_at, ?),
           airtable_record_id = COALESCE(?, airtable_record_id),
           updated_at = ?
       WHERE id = ?`,
      [
        paymentId,
        orderId,
        channel,
        amount,
        ts,
        airtableRecordId,
        ts,
        target.id,
      ]
    );
    return await getRegistrationById(target.id);
  }

  const newId = recordId || airtableRecordId || generateId("reg");
  await execute(
    `INSERT INTO registrations (
      id, student_name, parent_name, student_dob, grade, phone, email,
      source, payment_status, payment_id, order_id, amount, currency,
      payment_channel, paid_at, airtable_record_id, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Paid', ?, ?, ?, 'INR', ?, ?, ?, 'New', ?, ?)`,
    [
      newId,
      studentName || "N/A",
      parentName || "N/A",
      studentDob || "N/A",
      grade || "N/A",
      phone || "",
      email || "",
      channel || "Direct Payment",
      paymentId,
      orderId || null,
      amount,
      channel || "razorpay",
      ts,
      airtableRecordId || null,
      ts,
      ts,
    ]
  );
  return await getRegistrationById(newId);
}

export async function updateRegistrationAirtableId(id, airtableRecordId) {
  if (!id || !airtableRecordId) return;
  await execute("UPDATE registrations SET airtable_record_id = ?, updated_at = ? WHERE id = ?", [
    airtableRecordId,
    nowIso(),
    id,
  ]);
}

export async function listPendingRegistrations() {
  return await queryAll(
    "SELECT * FROM registrations WHERE payment_status != 'Paid' ORDER BY created_at ASC"
  );
}

export async function updateRegistrationReminder(id, reminderNumber) {
  const ts = nowIso();
  if (reminderNumber === 1) {
    await execute(
      "UPDATE registrations SET reminder_1_sent = 1, reminder_1_at = ?, updated_at = ? WHERE id = ?",
      [ts, ts, id]
    );
  } else {
    await execute(
      "UPDATE registrations SET reminder_1_sent = 1, reminder_2_sent = 1, reminder_2_at = ?, updated_at = ? WHERE id = ?",
      [ts, ts, id]
    );
  }
}

export async function updateRegistrationAdmin(id, { status, paymentStatus, adminNotes }) {
  const existing = await getRegistrationById(id);
  if (!existing) return null;
  await execute(
    `UPDATE registrations
     SET status = COALESCE(?, status),
         payment_status = COALESCE(?, payment_status),
         admin_notes = COALESCE(?, admin_notes),
         updated_at = ?
     WHERE id = ?`,
    [status ?? null, paymentStatus ?? null, adminNotes ?? null, nowIso(), existing.id]
  );
  return await getRegistrationById(existing.id);
}

/* =========================================================
   DETAILED APPLICATIONS
========================================================= */
export async function createDetailedApplication(data, { emailSent = false } = {}) {
  const ts = nowIso();
  const recordId = (data.recordId || data.registrationId || "").toString().trim();
  const paymentId = (data.paymentId || data.razorpay_payment_id || "").toString().trim();

  const existing = await getApplicationByRegistrationOrPayment(recordId, paymentId);
  if (existing) {
    await execute(
      `UPDATE applications
       SET email_sent = CASE WHEN ? = 1 THEN 1 ELSE email_sent END,
           updated_at = ?
       WHERE id = ?`,
      [emailSent ? 1 : 0, ts, existing.id]
    );
    return { application: await getApplicationById(existing.id), isNew: false };
  }

  const id = generateId("app");
  await execute(
    `INSERT INTO applications (
      id, registration_id, payment_id, full_name, dob, dob_words, class_applying, academic_year,
      place_of_birth, nationality, religion, category, mother_tongue, gender,
      disability, learning_disability, student_aadhar, sibling_details, second_language,
      father_name, father_mobile, father_email, father_profession, father_position,
      father_office, father_address, father_tel, father_annual_income, father_aadhar,
      mother_name, mother_mobile, mother_email, mother_profession, mother_position,
      mother_office, mother_address, mother_tel, mother_annual_income, mother_aadhar,
      history_json, declaration_name, declaration_date, payload_json,
      email_sent, review_status, created_at, updated_at
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?, ?,
      ?, ?, ?, ?,
      ?, 'Submitted', ?, ?
    )`,
    [
      id,
      recordId || null,
      paymentId || null,
      data.fullName || "Applicant",
      data.dob || "",
      data.dobWords || "",
      data.classApplying || "",
      data.year || "2027-28",
      data.placeOfBirth || "",
      data.nationality || "",
      data.religion || "",
      data.category || "",
      data.motherTongue || "",
      data.gender || "",
      data.disability || "",
      data.learningDisability || "",
      data.studentAadhar || "",
      data.siblingDetails || "",
      data.secondLanguage || "",
      data.fatherName || "",
      data.fatherMobile || "",
      data.fatherEmail || "",
      data.fatherProfession || "",
      data.fatherPosition || "",
      data.fatherOffice || "",
      data.fatherAddress || "",
      data.fatherTel || "",
      data.fatherAnnualIncome || "",
      data.fatherAadhar || "",
      data.motherName || "",
      data.motherMobile || "",
      data.motherEmail || "",
      data.motherProfession || "",
      data.motherPosition || "",
      data.motherOffice || "",
      data.motherAddress || "",
      data.motherTel || "",
      data.motherAnnualIncome || "",
      data.motherAadhar || "",
      JSON.stringify(data.history || []),
      data.declarationName || "",
      data.declarationDate || "",
      JSON.stringify(data),
      emailSent ? 1 : 0,
      ts,
      ts,
    ]
  );

  if (recordId) {
    await execute(
      "UPDATE registrations SET application_submitted = 1, updated_at = ? WHERE id = ? OR airtable_record_id = ?",
      [ts, recordId, recordId]
    );
  }

  return { application: await getApplicationById(id), isNew: true };
}

export async function getApplicationById(id) {
  if (!id) return null;
  return await queryOne("SELECT * FROM applications WHERE id = ?", [id]);
}

export async function getApplicationByRegistrationOrPayment(recordId, paymentId) {
  if (recordId && paymentId) {
    return await queryOne(
      "SELECT * FROM applications WHERE registration_id = ? OR payment_id = ?",
      [recordId, paymentId]
    );
  }
  if (recordId) {
    return await queryOne("SELECT * FROM applications WHERE registration_id = ?", [recordId]);
  }
  if (paymentId) {
    return await queryOne("SELECT * FROM applications WHERE payment_id = ?", [paymentId]);
  }
  return null;
}

export async function updateApplicationEmailStatus(id, emailSent) {
  if (!id) return;
  await execute("UPDATE applications SET email_sent = ?, updated_at = ? WHERE id = ?", [
    emailSent ? 1 : 0,
    nowIso(),
    id,
  ]);
}

export async function updateApplicationAdmin(id, { reviewStatus, adminNotes }) {
  const existing = await getApplicationById(id);
  if (!existing) return null;
  await execute(
    `UPDATE applications
     SET review_status = COALESCE(?, review_status),
         admin_notes = COALESCE(?, admin_notes),
         updated_at = ?
     WHERE id = ?`,
    [reviewStatus ?? null, adminNotes ?? null, nowIso(), id]
  );
  return await getApplicationById(id);
}

/* =========================================================
   ENQUIRIES
========================================================= */
export async function createEnquiry({
  refCode = null,
  idempotencyKey = null,
  parentName,
  childName = "N/A",
  childDob = "N/A",
  grade = "",
  phone = "",
  email = "",
  message = "",
  source = "Website Enquiry",
  mobileVerified = false,
  emailSent = false,
  airtableRecordId = null,
}) {
  const ts = nowIso();
  const id = generateId("enq");

  await execute(
    `INSERT INTO enquiries (
      id, ref_code, idempotency_key, parent_name, child_name, child_dob, grade,
      phone, email, message, source, mobile_verified, email_sent,
      airtable_record_id, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
    [
      id,
      refCode || id.slice(-8).toUpperCase(),
      idempotencyKey || null,
      parentName || "",
      childName || "N/A",
      childDob || "N/A",
      grade || "",
      phone || "",
      email || "",
      message || "",
      source || "Website Enquiry",
      mobileVerified ? 1 : 0,
      emailSent ? 1 : 0,
      airtableRecordId || null,
      ts,
      ts,
    ]
  );

  return await queryOne("SELECT * FROM enquiries WHERE id = ?", [id]);
}

export async function findRecentDuplicateEnquiry(phone, childName, grade, windowMs = 120000) {
  const cleanPhone = String(phone || "").replace(/\D/g, "").slice(-10);
  if (cleanPhone.length !== 10) return false;

  const rows = await queryAll("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 20");

  const now = Date.now();
  const normChild = String(childName || "").toLowerCase().trim();
  const normGrade = String(grade || "").toLowerCase().trim();

  for (const r of rows) {
    const rPhone = String(r.phone || "").replace(/\D/g, "").slice(-10);
    if (rPhone !== cleanPhone) continue;
    const createdMs = new Date(r.created_at).getTime();
    if (!isNaN(createdMs) && now - createdMs < windowMs) {
      const rChild = String(r.child_name || "").toLowerCase().trim();
      const rGrade = String(r.grade || "").toLowerCase().trim();
      if (rChild === normChild && rGrade === normGrade) {
        return true;
      }
    }
  }
  return false;
}

export async function updateEnquiryAdmin(id, { status, adminNotes }) {
  const existing = await queryOne("SELECT * FROM enquiries WHERE id = ?", [id]);
  if (!existing) return null;
  await execute(
    `UPDATE enquiries
     SET status = COALESCE(?, status),
         admin_notes = COALESCE(?, admin_notes),
         updated_at = ?
     WHERE id = ?`,
    [status ?? null, adminNotes ?? null, nowIso(), id]
  );
  return await queryOne("SELECT * FROM enquiries WHERE id = ?", [id]);
}

/* =========================================================
   CAREER APPLICATIONS
========================================================= */
export function saveResumeFile(originalName, buffer) {
  try {
    if (!fs.existsSync(RESUME_DIR)) {
      fs.mkdirSync(RESUME_DIR, { recursive: true });
    }
    const safeBase = String(originalName || "resume.pdf").replace(/[^a-zA-Z0-9._-]/g, "_");
    const storedName = `${Date.now()}_${crypto.randomBytes(3).toString("hex")}_${safeBase}`;
    const fullPath = path.join(RESUME_DIR, storedName);
    fs.writeFileSync(fullPath, buffer);
    return storedName;
  } catch (err) {
    console.warn("[db] saveResumeFile disk warning:", err.message);
    return "";
  }
}

export function getResumeFilePath(storedName) {
  if (!storedName) return null;
  const safeName = path.basename(storedName);
  const fullPath = path.join(RESUME_DIR, safeName);
  return fs.existsSync(fullPath) ? fullPath : null;
}

export async function createCareerApplication({
  name,
  gender = "",
  applyingFor = "",
  qualification = "",
  experience = "",
  resumeFilename = "",
  resumeMime = "",
  resumeSize = 0,
  resumePath = "",
  resumeData = null,
  emailSent = false,
}) {
  const ts = nowIso();
  const id = generateId("car");
  await execute(
    `INSERT INTO career_applications (
      id, name, gender, applying_for, qualification, experience,
      resume_filename, resume_mime, resume_size, resume_path, resume_data,
      email_sent, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?, ?)`,
    [
      id,
      name || "",
      gender || "",
      applyingFor || "",
      qualification || "",
      String(experience ?? ""),
      resumeFilename || "",
      resumeMime || "",
      resumeSize || 0,
      resumePath || "",
      resumeData || null,
      emailSent ? 1 : 0,
      ts,
      ts,
    ]
  );
  return await getCareerById(id);
}

export async function getCareerById(id, { includeData = false } = {}) {
  if (!id) return null;
  if (includeData) {
    return await queryOne("SELECT * FROM career_applications WHERE id = ?", [id]);
  }
  return await queryOne(
    `SELECT id, name, gender, applying_for, qualification, experience,
            resume_filename, resume_mime, resume_size, resume_path,
            email_sent, status, admin_notes, created_at, updated_at
     FROM career_applications WHERE id = ?`,
    [id]
  );
}

export async function updateCareerAdmin(id, { status, adminNotes }) {
  const existing = await getCareerById(id);
  if (!existing) return null;
  await execute(
    `UPDATE career_applications
     SET status = COALESCE(?, status),
         admin_notes = COALESCE(?, admin_notes),
         updated_at = ?
     WHERE id = ?`,
    [status ?? null, adminNotes ?? null, nowIso(), id]
  );
  return await getCareerById(id);
}

/* =========================================================
   PAYMENTS LOG
========================================================= */
export async function recordPaymentEvent({
  registrationId = null,
  orderId = null,
  paymentId = null,
  eventId = null,
  studentName = "",
  parentName = "",
  grade = "",
  phone = "",
  email = "",
  amount = 500,
  currency = "INR",
  status = "created",
  channel = "razorpay",
  rawPayload = null,
}) {
  const ts = nowIso();

  if (orderId && !paymentId) {
    const existingOrder = await queryOne(
      "SELECT * FROM payments WHERE order_id = ? AND payment_id IS NULL",
      [orderId]
    );
    if (existingOrder) {
      await execute("UPDATE payments SET status = ?, updated_at = ? WHERE id = ?", [
        status,
        ts,
        existingOrder.id,
      ]);
      return existingOrder;
    }
  }

  if (paymentId) {
    const existingPay = await queryOne("SELECT * FROM payments WHERE payment_id = ?", [
      paymentId,
    ]);
    if (existingPay) {
      await execute(
        `UPDATE payments
         SET status = ?,
             registration_id = COALESCE(?, registration_id),
             order_id = COALESCE(?, order_id),
             channel = COALESCE(?, channel),
             updated_at = ?
         WHERE id = ?`,
        [status, registrationId, orderId, channel, ts, existingPay.id]
      );
      return await queryOne("SELECT * FROM payments WHERE id = ?", [existingPay.id]);
    }
  }

  const id = generateId("pay");
  await execute(
    `INSERT INTO payments (
      id, registration_id, order_id, payment_id, event_id,
      student_name, parent_name, grade, phone, email,
      amount, currency, status, channel, raw_payload, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      registrationId || null,
      orderId || null,
      paymentId || null,
      eventId || null,
      studentName || "",
      parentName || "",
      grade || "",
      phone || "",
      email || "",
      amount || 500,
      currency || "INR",
      status || "created",
      channel || "razorpay",
      rawPayload
        ? typeof rawPayload === "string"
          ? rawPayload
          : JSON.stringify(rawPayload)
        : null,
      ts,
      ts,
    ]
  );
  return await queryOne("SELECT * FROM payments WHERE id = ?", [id]);
}

/* =========================================================
   ADMIN DASHBOARD QUERIES
========================================================= */
export async function getDashboardStats() {
  const regTotal = Number((await queryOne("SELECT COUNT(*) as c FROM registrations"))?.c || 0);
  const regPaid = Number(
    (await queryOne("SELECT COUNT(*) as c FROM registrations WHERE payment_status = 'Paid'"))?.c || 0
  );
  const regPending = Number(
    (await queryOne("SELECT COUNT(*) as c FROM registrations WHERE payment_status != 'Paid'"))?.c ||
      0
  );
  const revenue = Number(
    (
      await queryOne(
        "SELECT COALESCE(SUM(amount), 0) as s FROM registrations WHERE payment_status = 'Paid'"
      )
    )?.s || 0
  );

  const appTotal = Number((await queryOne("SELECT COUNT(*) as c FROM applications"))?.c || 0);
  const appSubmittedToday = Number(
    (
      await queryOne("SELECT COUNT(*) as c FROM applications WHERE created_at >= ?", [
        new Date().toISOString().slice(0, 10),
      ])
    )?.c || 0
  );

  const enqTotal = Number((await queryOne("SELECT COUNT(*) as c FROM enquiries"))?.c || 0);
  const enqNew = Number(
    (await queryOne("SELECT COUNT(*) as c FROM enquiries WHERE status = 'New'"))?.c || 0
  );

  const careerTotal = Number(
    (await queryOne("SELECT COUNT(*) as c FROM career_applications"))?.c || 0
  );
  const careerNew = Number(
    (await queryOne("SELECT COUNT(*) as c FROM career_applications WHERE status = 'New'"))?.c || 0
  );

  const hooksTotal = Number((await queryOne("SELECT COUNT(*) as c FROM hook_logs"))?.c || 0);
  const hooksFailed = Number(
    (await queryOne("SELECT COUNT(*) as c FROM hook_logs WHERE status = 'failed'"))?.c || 0
  );

  return {
    registrations: { total: regTotal, paid: regPaid, pending: regPending, revenue },
    applications: { total: appTotal, today: appSubmittedToday },
    enquiries: { total: enqTotal, newCount: enqNew },
    careers: { total: careerTotal, newCount: careerNew },
    hooks: { total: hooksTotal, failed: hooksFailed },
  };
}

export async function getAdminDataSnapshot() {
  const [stats, applications, registrations, enquiries, careers, payments, hookLogs] =
    await Promise.all([
      getDashboardStats(),
      queryAll("SELECT * FROM applications ORDER BY created_at DESC LIMIT 500"),
      queryAll("SELECT * FROM registrations ORDER BY created_at DESC LIMIT 500"),
      queryAll("SELECT * FROM enquiries ORDER BY created_at DESC LIMIT 500"),
      queryAll(
        `SELECT id, name, gender, applying_for, qualification, experience,
                resume_filename, resume_mime, resume_size, resume_path,
                email_sent, status, admin_notes, created_at, updated_at
         FROM career_applications ORDER BY created_at DESC LIMIT 500`
      ),
      queryAll("SELECT * FROM payments ORDER BY created_at DESC LIMIT 500"),
      queryAll("SELECT * FROM hook_logs ORDER BY created_at DESC LIMIT 300"),
    ]);

  return {
    stats,
    applications,
    registrations,
    enquiries,
    careers,
    payments,
    hookLogs,
    databaseEngine: isPostgresConfigured() ? "postgresql" : "sqlite",
  };
}
