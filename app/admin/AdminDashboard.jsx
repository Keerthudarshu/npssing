"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  MessageSquare,
  Briefcase,
  Webhook,
  LogOut,
  RefreshCw,
  Search,
  Download,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle,
  X,
  Printer,
  Link2,
  Lock,
  Eye,
  ShieldCheck,
  IndianRupee,
  Mail,
} from "lucide-react";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "applications", label: "Applications", icon: FileText },
  { id: "registrations", label: "Registrations", icon: CreditCard },
  { id: "enquiries", label: "Enquiries", icon: MessageSquare },
  { id: "careers", label: "Careers", icon: Briefcase },
  { id: "payments", label: "Payment Log", icon: IndianRupee },
  { id: "hooks", label: "Email & Hooks", icon: Webhook },
];

function formatDate(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return iso;
  }
}

function StatusBadge({ value }) {
  const v = String(value || "").toLowerCase();
  let cls = "bg-slate-100 text-slate-700 border-slate-200";
  if (
    v === "paid" ||
    v === "sent" ||
    v === "admitted" ||
    v === "hired" ||
    v === "enrolled" ||
    v === "converted"
  ) {
    cls = "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (
    v === "pending" ||
    v === "new" ||
    v === "submitted" ||
    v === "created" ||
    v === "under review"
  ) {
    cls = "bg-amber-50 text-amber-800 border-amber-200";
  } else if (
    v === "shortlisted" ||
    v === "contacted" ||
    v === "interviewed" ||
    v === "approved" ||
    v === "assessment scheduled"
  ) {
    cls = "bg-blue-50 text-blue-700 border-blue-200";
  } else if (v === "failed" || v === "rejected" || v === "closed") {
    cls = "bg-rose-50 text-rose-700 border-rose-200";
  } else if (v === "skipped") {
    cls = "bg-gray-100 text-gray-600 border-gray-200";
  }
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}
    >
      {value || "—"}
    </span>
  );
}

function exportCsv(filename, rows) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const escape = (val) => {
    const str = val === null || val === undefined ? "" : String(val);
    return `"${str.replace(/"/g, '""')}"`;
  };
  const csv = [
    headers.map(escape).join(","),
    ...rows.map((row) => headers.map((h) => escape(row[h])).join(",")),
  ].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState("");

  // Login form state
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard data state
  const [activeTab, setActiveTab] = useState("overview");
  const [data, setData] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [toast, setToast] = useState(null);

  // Modal / Drawer inspection state
  const [selectedItem, setSelectedItem] = useState(null); // { type, record }
  const [editStatus, setEditStatus] = useState("");
  const [editPaymentStatus, setEditPaymentStatus] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [savingUpdate, setSavingUpdate] = useState(false);

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const loadSnapshot = useCallback(async () => {
    setLoadingData(true);
    try {
      const res = await fetch("/api/admin/records", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch admin data");
      const json = await res.json();
      setData(json);
    } catch (err) {
      showToast(err.message || "Error loading dashboard data", "error");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/auth", { cache: "no-store" });
        if (res.ok) {
          const j = await res.json();
          setAuthenticated(true);
          setAdminUser(j.username || "admin");
          loadSnapshot();
        }
      } catch {
        // ignore
      } finally {
        setAuthChecked(true);
      }
    }
    checkAuth();
  }, [loadSnapshot]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoginError(j.error || "Invalid credentials");
        return;
      }
      setAuthenticated(true);
      setAdminUser(j.username || username);
      setPassword("");
      loadSnapshot();
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setData(null);
  };

  const openDetailModal = (type, record) => {
    setSelectedItem({ type, record });
    if (type === "application") {
      setEditStatus(record.review_status || "Submitted");
      setEditNotes(record.admin_notes || "");
    } else if (type === "registration") {
      setEditStatus(record.status || "New");
      setEditPaymentStatus(record.payment_status || "Pending");
      setEditNotes(record.admin_notes || "");
    } else {
      setEditStatus(record.status || "New");
      setEditNotes(record.admin_notes || "");
    }
  };

  const handleSaveAdminUpdate = async () => {
    if (!selectedItem) return;
    setSavingUpdate(true);
    try {
      const payload = {
        type: selectedItem.type,
        id: selectedItem.record.id,
        status: editStatus,
        reviewStatus: editStatus,
        adminNotes: editNotes,
      };
      if (selectedItem.type === "registration") {
        payload.paymentStatus = editPaymentStatus;
      }

      const res = await fetch("/api/admin/records", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed to update record");

      showToast("Record updated successfully");
      setSelectedItem({ type: selectedItem.type, record: j.record });
      await loadSnapshot();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleCopyPaymentLink = async (recordId) => {
    try {
      const res = await fetch("/api/admin/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate_payment_link", recordId }),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed to generate link");
      await navigator.clipboard.writeText(j.paymentUrl);
      showToast("72-hour resume payment link copied to clipboard!");
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const openPrintableApplication = (app) => {
    let payload = {};
    try {
      payload = app.payload_json ? JSON.parse(app.payload_json) : {};
    } catch {
      payload = {};
    }
    const merged = {
      fullName: app.full_name,
      dob: app.dob,
      dobWords: app.dob_words,
      classApplying: app.class_applying,
      year: app.academic_year,
      placeOfBirth: app.place_of_birth,
      nationality: app.nationality,
      religion: app.religion,
      category: app.category,
      motherTongue: app.mother_tongue,
      gender: app.gender,
      disability: app.disability,
      learningDisability: app.learning_disability,
      studentAadhar: app.student_aadhar,
      siblingDetails: app.sibling_details,
      secondLanguage: app.second_language,
      fatherName: app.father_name,
      fatherMobile: app.father_mobile,
      fatherAddress: app.father_address,
      fatherTel: app.father_tel,
      fatherEmail: app.father_email,
      fatherProfession: app.father_profession,
      fatherPosition: app.father_position,
      fatherOffice: app.father_office,
      fatherAnnualIncome: app.father_annual_income,
      fatherAadhar: app.father_aadhar,
      motherName: app.mother_name,
      motherMobile: app.mother_mobile,
      motherAddress: app.mother_address,
      motherTel: app.mother_tel,
      motherEmail: app.mother_email,
      motherProfession: app.mother_profession,
      motherPosition: app.mother_position,
      motherOffice: app.mother_office,
      motherAnnualIncome: app.mother_annual_income,
      motherAadhar: app.mother_aadhar,
      declarationName: app.declaration_name,
      declarationDate: app.declaration_date,
      ...payload,
    };
    const encoded = encodeURIComponent(JSON.stringify(merged));
    window.open(`/registration-print?data=${encoded}`, "_blank");
  };

  // Filtered datasets
  const q = searchQuery.trim().toLowerCase();

  const filteredApplications = useMemo(() => {
    const list = data?.applications || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.review_status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [
        item.id,
        item.full_name,
        item.class_applying,
        item.father_name,
        item.mother_name,
        item.father_mobile,
        item.father_email,
        item.payment_id,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  const filteredRegistrations = useMemo(() => {
    const list = data?.registrations || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.payment_status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [
        item.id,
        item.student_name,
        item.parent_name,
        item.grade,
        item.phone,
        item.email,
        item.payment_id,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  const filteredEnquiries = useMemo(() => {
    const list = data?.enquiries || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [
        item.ref_code,
        item.parent_name,
        item.child_name,
        item.grade,
        item.phone,
        item.email,
        item.source,
        item.message,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  const filteredCareers = useMemo(() => {
    const list = data?.careers || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [item.name, item.applying_for, item.qualification, item.resume_filename]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  const filteredPayments = useMemo(() => {
    const list = data?.payments || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [item.order_id, item.payment_id, item.student_name, item.parent_name, item.phone, item.email]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  const filteredHooks = useMemo(() => {
    const list = data?.hookLogs || [];
    return list.filter((item) => {
      if (statusFilter !== "ALL" && (item.status || "").toLowerCase() !== statusFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return [item.hook_type, item.entity_type, item.entity_id, item.recipient, item.details]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [data, q, statusFilter]);

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-[#0D1D85]">
          <RefreshCw className="w-8 h-8 animate-spin" />
          <p className="text-sm font-semibold">Loading Admin Portal...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-[#F4F6FF] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-blue-100 overflow-hidden">
          <div className="bg-[#0D1D85] p-8 text-center text-white">
            <img
              src="/assets/logo/logo.png"
              alt="NPS Logo"
              className="w-16 h-16 mx-auto mb-3 bg-white rounded-full p-1 object-contain"
            />
            <h1 className="text-xl font-bold uppercase tracking-wide">
              NPS Singanayakanahalli
            </h1>
            <p className="text-blue-200 text-xs mt-1">
              Admissions &amp; Operations Admin Dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0D1D85] bg-blue-50 border border-blue-100 px-3 py-2 rounded-xl">
              <Lock className="w-4 h-4 shrink-0" />
              <span>Authorized School Staff Login</span>
            </div>

            {loginError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium px-3 py-2.5 rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0D1D85] focus:ring-2 focus:ring-[#0D1D85]/20 outline-none text-sm text-slate-900"
                placeholder="admin"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#0D1D85] focus:ring-2 focus:ring-[#0D1D85]/20 outline-none text-sm text-slate-900"
                placeholder="Enter admin password"
              />
            </div>

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#0D1D85] hover:bg-[#071257] text-white font-bold py-3 rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-60"
            >
              {loggingIn ? "Signing In..." : "Sign In to Dashboard"}
            </button>

            <div className="text-center pt-2">
              <Link
                href="/"
                className="text-xs text-slate-500 hover:text-[#0D1D85] underline"
              >
                &larr; Back to School Website
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const stats = data?.stats || {
    registrations: { total: 0, paid: 0, pending: 0, revenue: 0 },
    applications: { total: 0, today: 0 },
    enquiries: { total: 0, newCount: 0 },
    careers: { total: 0, newCount: 0 },
    hooks: { total: 0, failed: 0 },
  };

  return (
    <div className="min-h-screen bg-[#F4F6FF] text-slate-900 flex flex-col lg:flex-row font-sans">
      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-[100] px-4 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2 border ${
            toast.type === "error"
              ? "bg-rose-600 text-white border-rose-700"
              : "bg-[#0D1D85] text-white border-blue-900"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="w-4 h-4" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#FFC233]" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#0D1D85] text-white shrink-0 flex flex-col justify-between">
        <div>
          <div className="p-5 border-b border-white/10 flex items-center gap-3">
            <img
              src="/assets/logo/logo.png"
              alt="NPS Logo"
              className="w-10 h-10 bg-white rounded-full p-0.5 object-contain shrink-0"
            />
            <div className="leading-tight">
              <div className="text-xs font-bold uppercase tracking-wider text-[#FFC233]">
                NPS Admin
              </div>
              <div className="text-sm font-bold truncate">Singanayakanahalli</div>
            </div>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              let badge = null;
              if (tab.id === "applications") badge = stats.applications.total;
              if (tab.id === "registrations") badge = stats.registrations.total;
              if (tab.id === "enquiries") badge = stats.enquiries.total;
              if (tab.id === "careers") badge = stats.careers.total;
              if (tab.id === "payments") badge = (data?.payments || []).length;
              if (tab.id === "hooks") badge = stats.hooks.total;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setStatusFilter("ALL");
                    setSearchQuery("");
                  }}
                  className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#FFC233] text-[#0D1D85] shadow-md"
                      : "text-blue-100 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </span>
                  {badge !== null && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? "bg-[#0D1D85] text-white"
                          : "bg-white/15 text-blue-100"
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 space-y-2 hidden lg:block">
          <Link
            href="/studio"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-blue-100 hover:bg-white/10 transition-colors"
          >
            <span>Sanity Content Studio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-blue-100 hover:bg-white/10 transition-colors"
          >
            <span>Open Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out ({adminUser})</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Top Bar */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl shadow-sm border border-slate-200/80">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#0D1D85]">
              {TABS.find((t) => t.id === activeTab)?.label || "Dashboard"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Real-time database records for Admissions, Forms, Payments &amp; Automated Hooks
            </p>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            {data?.databaseEngine && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                  data.databaseEngine === "postgresql"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-amber-50 text-amber-800 border-amber-200"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    data.databaseEngine === "postgresql" ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {data.databaseEngine === "postgresql"
                  ? "Supabase PostgreSQL Connected"
                  : "Local SQLite Active"}
              </span>
            )}
            <button
              onClick={loadSnapshot}
              disabled={loadingData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1D85] hover:bg-[#071257] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loadingData ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>
            <button
              onClick={handleLogout}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 text-rose-700 text-xs font-semibold border border-rose-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
              <div
                onClick={() => setActiveTab("applications")}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-[#0D1D85]/40 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                  <span>Detailed Applications</span>
                  <FileText className="w-4 h-4 text-[#0D1D85]" />
                </div>
                <div className="text-3xl font-black text-[#0D1D85] mt-2">
                  {stats.applications.total}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.applications.today} submitted today
                </p>
              </div>

              <div
                onClick={() => setActiveTab("registrations")}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-emerald-400 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                  <span>Paid Registrations</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="text-3xl font-black text-emerald-700 mt-2">
                  {stats.registrations.paid}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.registrations.pending} pending payment
                </p>
              </div>

              <div
                onClick={() => setActiveTab("payments")}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-[#FFC233] transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                  <span>Fee Revenue</span>
                  <IndianRupee className="w-4 h-4 text-amber-600" />
                </div>
                <div className="text-3xl font-black text-slate-900 mt-2">
                  ₹{Number(stats.registrations.revenue || 0).toLocaleString("en-IN")}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  ₹500 per verified registration
                </p>
              </div>

              <div
                onClick={() => setActiveTab("enquiries")}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-blue-400 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                  <span>Total Enquiries</span>
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-3xl font-black text-slate-900 mt-2">
                  {stats.enquiries.total}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.enquiries.newCount} awaiting follow-up
                </p>
              </div>

              <div
                onClick={() => setActiveTab("careers")}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 hover:border-purple-400 transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
                  <span>Career Resumes</span>
                  <Briefcase className="w-4 h-4 text-purple-600" />
                </div>
                <div className="text-3xl font-black text-slate-900 mt-2">
                  {stats.careers.total}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {stats.careers.newCount} new applicants
                </p>
              </div>
            </div>

            {/* Recent Applications & Recent Enquiries */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-[#0D1D85] text-base">
                    Latest Detailed Applications
                  </h2>
                  <button
                    onClick={() => setActiveTab("applications")}
                    className="text-xs font-semibold text-[#0D1D85] hover:underline cursor-pointer"
                  >
                    View all &rarr;
                  </button>
                </div>
                {(data?.applications || []).length === 0 ? (
                  <p className="text-sm text-slate-400 py-8 text-center">
                    No detailed application forms submitted yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {(data?.applications || []).slice(0, 5).map((app) => (
                      <div
                        key={app.id}
                        onClick={() => openDetailModal("application", app)}
                        className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-lg cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            {app.full_name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {app.class_applying || "—"} • Pay ID: {app.payment_id || "—"}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <StatusBadge value={app.review_status} />
                          <span className="text-[11px] text-slate-400">
                            {formatDate(app.created_at)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-[#0D1D85] text-base">
                    Latest Registrations &amp; Enquiries
                  </h2>
                  <button
                    onClick={() => setActiveTab("registrations")}
                    className="text-xs font-semibold text-[#0D1D85] hover:underline cursor-pointer"
                  >
                    View all &rarr;
                  </button>
                </div>
                {(data?.registrations || []).length === 0 &&
                (data?.enquiries || []).length === 0 ? (
                  <p className="text-sm text-slate-400 py-8 text-center">
                    No registrations or enquiries recorded yet.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {(data?.registrations || []).slice(0, 4).map((reg) => (
                      <div
                        key={reg.id}
                        onClick={() => openDetailModal("registration", reg)}
                        className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-lg cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            {reg.student_name} ({reg.grade || "General"})
                          </div>
                          <div className="text-xs text-slate-500">
                            Parent: {reg.parent_name} • {reg.phone}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <StatusBadge value={reg.payment_status} />
                        </div>
                      </div>
                    ))}
                    {(data?.enquiries || []).slice(0, 3).map((enq) => (
                      <div
                        key={enq.id}
                        onClick={() => openDetailModal("enquiry", enq)}
                        className="py-3 flex items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-lg cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            Enquiry: {enq.parent_name}
                          </div>
                          <div className="text-xs text-slate-500">
                            {enq.source} • {enq.grade || "General"}
                          </div>
                        </div>
                        <StatusBadge value={enq.status} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Automated Hooks */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-[#0D1D85] text-base flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Recent Email, Payment &amp; Webhook Hooks</span>
                </h2>
                <button
                  onClick={() => setActiveTab("hooks")}
                  className="text-xs font-semibold text-[#0D1D85] hover:underline cursor-pointer"
                >
                  Full Hook Log &rarr;
                </button>
              </div>
              {(data?.hookLogs || []).length === 0 ? (
                <p className="text-sm text-slate-400 py-6 text-center">
                  Hook activity will appear here as forms and payments are submitted.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="text-slate-500 border-b border-slate-200">
                      <tr>
                        <th className="py-2 pr-4">Hook</th>
                        <th className="py-2 pr-4">Entity</th>
                        <th className="py-2 pr-4">Recipient</th>
                        <th className="py-2 pr-4">Status</th>
                        <th className="py-2 pr-4">Details</th>
                        <th className="py-2">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(data?.hookLogs || []).slice(0, 6).map((h) => (
                        <tr key={h.id}>
                          <td className="py-2.5 pr-4 font-mono font-semibold text-slate-800">
                            {h.hook_type}
                          </td>
                          <td className="py-2.5 pr-4 text-slate-600">{h.entity_type}</td>
                          <td className="py-2.5 pr-4 text-slate-600 max-w-[180px] truncate">
                            {h.recipient || "—"}
                          </td>
                          <td className="py-2.5 pr-4">
                            <StatusBadge value={h.status} />
                          </td>
                          <td className="py-2.5 pr-4 text-slate-600 max-w-[260px] truncate">
                            {h.details}
                          </td>
                          <td className="py-2.5 text-slate-400 whitespace-nowrap">
                            {formatDate(h.created_at)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* FILTER & SEARCH BAR FOR DATA TABS */}
        {activeTab !== "overview" && (
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, phone, email, grade, or payment ID..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:border-[#0D1D85] focus:ring-2 focus:ring-[#0D1D85]/15 outline-none"
              />
            </div>

            <div className="flex items-center gap-2.5 flex-wrap">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white text-slate-700 outline-none cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                {activeTab === "applications" && (
                  <>
                    <option value="Submitted">Submitted</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Admitted">Admitted</option>
                    <option value="Rejected">Rejected</option>
                  </>
                )}
                {activeTab === "registrations" && (
                  <>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                  </>
                )}
                {activeTab === "enquiries" && (
                  <>
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Converted">Converted</option>
                    <option value="Closed">Closed</option>
                  </>
                )}
                {activeTab === "careers" && (
                  <>
                    <option value="New">New</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Interviewed">Interviewed</option>
                    <option value="Hired">Hired</option>
                    <option value="Rejected">Rejected</option>
                  </>
                )}
                {activeTab === "payments" && (
                  <>
                    <option value="paid">Paid</option>
                    <option value="created">Created</option>
                    <option value="failed">Failed</option>
                  </>
                )}
                {activeTab === "hooks" && (
                  <>
                    <option value="sent">Sent</option>
                    <option value="skipped">Skipped</option>
                    <option value="failed">Failed</option>
                  </>
                )}
              </select>

              <button
                onClick={() => {
                  const map = {
                    applications: filteredApplications,
                    registrations: filteredRegistrations,
                    enquiries: filteredEnquiries,
                    careers: filteredCareers,
                    payments: filteredPayments,
                    hooks: filteredHooks,
                  };
                  exportCsv(`nps-${activeTab}-${new Date().toISOString().slice(0, 10)}.csv`, map[activeTab] || []);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        )}

        {/* APPLICATIONS TAB */}
        {activeTab === "applications" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Applicant</th>
                    <th className="px-4 py-3">Class / Year</th>
                    <th className="px-4 py-3">Father / Mother</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Payment ID</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Submitted</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplications.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                        No detailed applications found.
                      </td>
                    </tr>
                  ) : (
                    filteredApplications.map((app) => (
                      <tr key={app.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#0D1D85]">{app.full_name}</div>
                          <div className="text-xs text-slate-400 font-mono">{app.id}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="font-semibold">{app.class_applying || "—"}</div>
                          <div className="text-slate-500">{app.academic_year || "2027-28"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div>{app.father_name || "—"}</div>
                          <div className="text-slate-500">{app.mother_name || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div>{app.father_mobile || app.mother_mobile || "—"}</div>
                          <div className="text-slate-500">{app.father_email || app.mother_email || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs font-mono text-slate-700">
                          {app.payment_id || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge value={app.review_status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(app.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                          <button
                            onClick={() => openDetailModal("application", app)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D1D85]/10 text-[#0D1D85] hover:bg-[#0D1D85]/20 text-xs font-semibold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Inspect</span>
                          </button>
                          <button
                            onClick={() => openPrintableApplication(app)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-semibold cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Print</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* REGISTRATIONS TAB */}
        {activeTab === "registrations" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Student &amp; Parent</th>
                    <th className="px-4 py-3">Grade &amp; DOB</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">App Form</th>
                    <th className="px-4 py-3">Admin Status</th>
                    <th className="px-4 py-3">Created</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRegistrations.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                        No registration leads found.
                      </td>
                    </tr>
                  ) : (
                    filteredRegistrations.map((reg) => (
                      <tr key={reg.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#0D1D85]">{reg.student_name}</div>
                          <div className="text-xs text-slate-500">Parent: {reg.parent_name}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="font-semibold">{reg.grade || "—"}</div>
                          <div className="text-slate-500">DOB: {reg.student_dob || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div>{reg.phone || "—"}</div>
                          <div className="text-slate-500">{reg.email || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs space-y-1">
                          <div>
                            <StatusBadge value={reg.payment_status} />
                          </div>
                          <div className="font-mono text-[11px] text-slate-500 truncate max-w-[140px]">
                            {reg.payment_id || "—"}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {reg.application_submitted ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Submitted
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-slate-400">
                              <Clock className="w-3.5 h-3.5" /> Not yet
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge value={reg.status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(reg.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                          {reg.payment_status !== "Paid" && (
                            <button
                              onClick={() => handleCopyPaymentLink(reg.id)}
                              title="Copy 72-hour resume payment link"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-semibold cursor-pointer"
                            >
                              <Link2 className="w-3.5 h-3.5" />
                              <span>Pay Link</span>
                            </button>
                          )}
                          <button
                            onClick={() => openDetailModal("registration", reg)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D1D85]/10 text-[#0D1D85] hover:bg-[#0D1D85]/20 text-xs font-semibold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Manage</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ENQUIRIES TAB */}
        {activeTab === "enquiries" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Ref / Source</th>
                    <th className="px-4 py-3">Parent &amp; Child</th>
                    <th className="px-4 py-3">Grade / DOB</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Received</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                        No enquiries found.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3 text-xs">
                          <div className="font-mono font-bold text-[#0D1D85]">
                            {enq.ref_code || enq.id}
                          </div>
                          <div className="text-slate-500">{enq.source}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="font-bold text-slate-900">{enq.parent_name}</div>
                          <div className="text-slate-500">Child: {enq.child_name || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="font-semibold">{enq.grade || "—"}</div>
                          <div className="text-slate-500">{enq.child_dob || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="flex items-center gap-1">
                            <span>{enq.phone || "—"}</span>
                            {Boolean(enq.mobile_verified) && (
                              <ShieldCheck
                                className="w-3.5 h-3.5 text-emerald-600"
                                title="OTP Verified"
                              />
                            )}
                          </div>
                          <div className="text-slate-500">{enq.email || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600 max-w-[220px] truncate">
                          {enq.message || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge value={enq.status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(enq.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => openDetailModal("enquiry", enq)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D1D85]/10 text-[#0D1D85] hover:bg-[#0D1D85]/20 text-xs font-semibold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CAREERS TAB */}
        {activeTab === "careers" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Applying For</th>
                    <th className="px-4 py-3">Qualification</th>
                    <th className="px-4 py-3">Experience</th>
                    <th className="px-4 py-3">Resume</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Applied At</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCareers.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-10 text-center text-slate-400">
                        No career applications found.
                      </td>
                    </tr>
                  ) : (
                    filteredCareers.map((car) => (
                      <tr key={car.id} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#0D1D85]">{car.name}</div>
                          <div className="text-xs text-slate-500 capitalize">
                            {car.gender || "—"}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold">
                          {car.applying_for || "—"}
                        </td>
                        <td className="px-4 py-3 text-xs">{car.qualification || "—"}</td>
                        <td className="px-4 py-3 text-xs">{car.experience || "0"} Years</td>
                        <td className="px-4 py-3 text-xs">
                          {car.resume_path ? (
                            <a
                              href={`/api/admin/resumes/${car.id}`}
                              className="inline-flex items-center gap-1 text-[#0D1D85] font-semibold hover:underline"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span className="truncate max-w-[140px]">
                                {car.resume_filename || "Resume"}
                              </span>
                            </a>
                          ) : (
                            <span className="text-slate-400">None</span>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge value={car.status} />
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500 whitespace-nowrap">
                          {formatDate(car.created_at)}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            onClick={() => openDetailModal("career", car)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0D1D85]/10 text-[#0D1D85] hover:bg-[#0D1D85]/20 text-xs font-semibold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Manage</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PAYMENT LOG TAB */}
        {activeTab === "payments" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Order / Payment ID</th>
                    <th className="px-4 py-3">Student &amp; Parent</th>
                    <th className="px-4 py-3">Grade</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Channel</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPayments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                        No Razorpay payment events recorded yet.
                      </td>
                    </tr>
                  ) : (
                    filteredPayments.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/80 text-xs">
                        <td className="px-4 py-3 font-mono">
                          <div className="font-bold text-[#0D1D85]">{p.payment_id || "—"}</div>
                          <div className="text-slate-500">{p.order_id || "—"}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-900">{p.student_name || "—"}</div>
                          <div className="text-slate-500">{p.parent_name || "—"}</div>
                        </td>
                        <td className="px-4 py-3">{p.grade || "—"}</td>
                        <td className="px-4 py-3 font-bold">
                          ₹{p.amount || 500} {p.currency || "INR"}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{p.channel || "—"}</td>
                        <td className="px-4 py-3">
                          <StatusBadge value={p.status} />
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {formatDate(p.created_at)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* HOOKS & EMAIL LOGS TAB */}
        {activeTab === "hooks" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Hook Type</th>
                    <th className="px-4 py-3">Entity</th>
                    <th className="px-4 py-3">Recipient</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Details</th>
                    <th className="px-4 py-3">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHooks.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                        No hook logs yet.
                      </td>
                    </tr>
                  ) : (
                    filteredHooks.map((h) => (
                      <tr key={h.id} className="hover:bg-slate-50/80 text-xs">
                        <td className="px-4 py-3 font-mono font-bold text-[#0D1D85]">
                          {h.hook_type}
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-semibold">{h.entity_type}</div>
                          <div className="text-slate-400 font-mono">{h.entity_id || "—"}</div>
                        </td>
                        <td className="px-4 py-3 text-slate-600 max-w-[200px] break-all">
                          {h.recipient || "—"}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge value={h.status} />
                        </td>
                        <td className="px-4 py-3 text-slate-600 max-w-[320px]">
                          {h.details || "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                          {formatDate(h.created_at)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* DETAIL / EDIT MODAL */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#0D1D85] text-white px-6 py-4 flex items-center justify-between z-10">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#FFC233] font-bold">
                  {selectedItem.type} Record
                </div>
                <h3 className="text-lg font-bold">
                  {selectedItem.record.full_name ||
                    selectedItem.record.student_name ||
                    selectedItem.record.parent_name ||
                    selectedItem.record.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 rounded-full hover:bg-white/15 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Record Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs">
                {Object.entries(selectedItem.record)
                  .filter(
                    ([k]) =>
                      k !== "payload_json" &&
                      k !== "history_json" &&
                      k !== "admin_notes" &&
                      k !== "resume_path"
                  )
                  .map(([key, val]) => (
                    <div key={key} className="break-words">
                      <span className="text-slate-400 uppercase font-semibold block text-[10px]">
                        {key.replace(/_/g, " ")}
                      </span>
                      <span className="text-slate-800 font-medium">
                        {val === null || val === undefined || val === "" ? "—" : String(val)}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Previous Schooling History for Detailed Applications */}
              {selectedItem.type === "application" &&
                selectedItem.record.history_json && (() => {
                  let hist = [];
                  try {
                    hist = JSON.parse(selectedItem.record.history_json);
                  } catch {
                    hist = [];
                  }
                  const nonEmpty = hist.filter(
                    (r) => r.school || r.class || r.board || r.yearFrom
                  );
                  if (nonEmpty.length === 0) return null;
                  return (
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-500 mb-2">
                        Previous Schooling History
                      </h4>
                      <div className="overflow-x-auto border border-slate-200 rounded-xl">
                        <table className="w-full text-xs text-left">
                          <thead className="bg-slate-50 border-b border-slate-200">
                            <tr>
                              <th className="p-2">Years</th>
                              <th className="p-2">School</th>
                              <th className="p-2">Class</th>
                              <th className="p-2">Board</th>
                              <th className="p-2">Marks (E/H/M/S)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {nonEmpty.map((h, i) => (
                              <tr key={i}>
                                <td className="p-2">
                                  {h.yearFrom} – {h.yearTo}
                                </td>
                                <td className="p-2 font-semibold">{h.school}</td>
                                <td className="p-2">{h.class}</td>
                                <td className="p-2">{h.board}</td>
                                <td className="p-2">
                                  {h.marksEng || "-"} / {h.marksHindi || "-"} /{" "}
                                  {h.marksMath || "-"} / {h.marksScience || "-"}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })()}

              {/* Admin Controls */}
              <div className="bg-[#F4F6FF] p-4 rounded-2xl border border-blue-100 space-y-4">
                <h4 className="text-sm font-bold text-[#0D1D85]">
                  Admin Workflow &amp; Notes
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Workflow Status
                    </label>
                    <select
                      value={editStatus}
                      onChange={(e) => setEditStatus(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                    >
                      {selectedItem.type === "application" && (
                        <>
                          <option value="Submitted">Submitted</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Admitted">Admitted</option>
                          <option value="Rejected">Rejected</option>
                        </>
                      )}
                      {selectedItem.type === "registration" && (
                        <>
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Assessment Scheduled">Assessment Scheduled</option>
                          <option value="Approved">Approved</option>
                          <option value="Enrolled">Enrolled</option>
                          <option value="Archived">Archived</option>
                        </>
                      )}
                      {selectedItem.type === "enquiry" && (
                        <>
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Converted">Converted</option>
                          <option value="Closed">Closed</option>
                        </>
                      )}
                      {selectedItem.type === "career" && (
                        <>
                          <option value="New">New</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Interviewed">Interviewed</option>
                          <option value="Hired">Hired</option>
                          <option value="Rejected">Rejected</option>
                        </>
                      )}
                    </select>
                  </div>

                  {selectedItem.type === "registration" && (
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Payment Status
                      </label>
                      <select
                        value={editPaymentStatus}
                        onChange={(e) => setEditPaymentStatus(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Paid">Paid</option>
                        <option value="Failed">Failed</option>
                      </select>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Internal Admin Notes
                  </label>
                  <textarea
                    rows={3}
                    value={editNotes}
                    onChange={(e) => setEditNotes(e.target.value)}
                    placeholder="Add review remarks, follow-up date, or document verification notes..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2">
                    {selectedItem.type === "application" && (
                      <button
                        type="button"
                        onClick={() => openPrintableApplication(selectedItem.record)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Open Printable Form</span>
                      </button>
                    )}
                    {selectedItem.type === "career" && selectedItem.record.resume_path && (
                      <a
                        href={`/api/admin/resumes/${selectedItem.record.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Resume</span>
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleSaveAdminUpdate}
                    disabled={savingUpdate}
                    className="px-5 py-2.5 rounded-xl bg-[#0D1D85] hover:bg-[#071257] text-white text-xs sm:text-sm font-bold shadow-md cursor-pointer disabled:opacity-60"
                  >
                    {savingUpdate ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
