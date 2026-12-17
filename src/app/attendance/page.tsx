"use client";

import Link from "next/link";
import { useState } from "react";

const students = [
  { id: 1, name: "Ahmed Khan", rollNo: "Roll no. 01" },
  { id: 2, name: "Sara Ali", rollNo: "Roll no. 02" },
  { id: 3, name: "Bilal Sheikh", rollNo: "Roll no. 03" },
  { id: 4, name: "Zainab Fatima", rollNo: "Roll no. 04" },
  { id: 5, name: "Hassan Ali", rollNo: "Roll no. 05" },
  { id: 6, name: "Ayesha Khan", rollNo: "Roll no. 06" },
  { id: 7, name: "Usman Tariq", rollNo: "Roll no. 07" },
  { id: 8, name: "Fatima Noor", rollNo: "Roll no. 08" },
];

export default function AttendancePage() {
  const [present, setPresent] = useState<boolean[]>(() => students.map(() => true));
  const [submitted, setSubmitted] = useState(false);

  const presentCount = present.filter(Boolean).length;
  const absentNames = students.filter((_, i) => !present[i]).map((s) => s.name);

  function toggle(index: number) {
    setSubmitted(false);
    setPresent((prev) => prev.map((value, i) => (i === index ? !value : value)));
  }

  function markAllPresent() {
    setSubmitted(false);
    setPresent(students.map(() => true));
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-md px-4 py-6">
        <div className="mb-5 flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-slate-900">
            ← Dashboard
          </Link>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Teacher View
          </span>
        </div>

        <h1 className="text-xl font-bold text-slate-900">Attendance — Batch 2024-A</h1>
        <p className="mt-1 text-sm text-gray-500">Today&apos;s attendance</p>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {presentCount} of {students.length} present
            </p>
            <p className="text-xs text-gray-500">{students.length - presentCount} absent</p>
          </div>
          <button
            type="button"
            onClick={markAllPresent}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Mark all present
          </button>
        </div>

        <ul className="mt-4 space-y-3">
          {students.map((student, index) => (
            <li
              key={student.id}
              className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm"
            >
              <div>
                <p className="font-medium text-slate-900">{student.name}</p>
                <p className="text-xs text-gray-500">{student.rollNo}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`text-sm font-semibold ${
                    present[index] ? "text-emerald-600" : "text-red-600"
                  }`}
                >
                  {present[index] ? "Present" : "Absent"}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={present[index]}
                  aria-label={`${student.name} attendance`}
                  onClick={() => toggle(index)}
                  className={`inline-flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors ${
                    present[index] ? "bg-emerald-600" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      present[index] ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="mt-5 w-full rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          Submit Attendance &amp; Notify Parents
        </button>

        {submitted && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            {absentNames.length === 0 ? (
              <p className="text-sm font-medium text-emerald-800">
                ✓ Attendance submitted. All students present — no parent alerts needed.
              </p>
            ) : (
              <>
                <p className="text-sm font-medium text-emerald-800">
                  ✓ Attendance submitted. WhatsApp alert sent to parents of{" "}
                  {absentNames.length} absent student{absentNames.length > 1 ? "s" : ""}:
                </p>
                <p className="mt-1 text-sm text-emerald-700">{absentNames.join(", ")}</p>
                <p className="mt-2 text-xs text-emerald-600">
                  (Simulated in this demo — real WhatsApp messages activate after launch.)
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
