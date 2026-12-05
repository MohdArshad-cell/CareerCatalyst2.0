"use client";

import { CheckCircle2, ExternalLink, FileSpreadsheet, ShieldCheck } from "lucide-react";

const trackerRows = [
  {
    company: "Northstar Logistics (Anonymized)",
    role: "Supply Chain Analyst",
    portal: "Workday",
    jobLink: "myworkdayjobs.com/...",
    dateApplied: "Dec 04",
    resumeVersion: "SupplyChain_v4_JD.pdf",
    status: "Applied",
  },
  {
    company: "Summit Health Partners",
    role: "Business Analyst",
    portal: "Greenhouse",
    jobLink: "boards.greenhouse.io/...",
    dateApplied: "Dec 04",
    resumeVersion: "BA_Healthcare_v2.docx",
    status: "Applied",
  },
  {
    company: "Meridian Capital Group",
    role: "Financial Analyst",
    portal: "Lever",
    jobLink: "jobs.lever.co/...",
    dateApplied: "Dec 03",
    resumeVersion: "FinAnalyst_FPnA_v3.pdf",
    status: "Screen Invite",
  },
  {
    company: "ClearView Retail Corp",
    role: "Data Analyst",
    portal: "iCIMS",
    jobLink: "careers.icims.com/...",
    dateApplied: "Dec 03",
    resumeVersion: "DataAnalyst_SQL_v5.pdf",
    status: "Applied",
  },
  {
    company: "Apex Manufacturing US",
    role: "Operations Analyst",
    portal: "Workday",
    jobLink: "myworkdayjobs.com/...",
    dateApplied: "Dec 02",
    resumeVersion: "Ops_Lean_v2.docx",
    status: "Applied",
  },
];

export function TrackerPreview({ compact = false }: { compact?: boolean }) {
  const rows = compact ? trackerRows.slice(0, 4) : trackerRows;

  return (
    <div className="bg-zinc-950/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Google Sheets-style Top Bar */}
      <div className="bg-zinc-900/90 border-b border-white/10 px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">
              Client Application Tracker — Live Google Sheet
            </div>
            <div className="text-[11px] text-zinc-400 font-mono truncate">
              Updated daily · 24/7 view access · 100% manual submissions
            </div>
          </div>
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono uppercase tracking-wider shrink-0">
          <ShieldCheck className="w-3 h-3" />
          No Bots
        </div>
      </div>

      {/* Spreadsheet Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/60 border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              <th className="py-2.5 px-3 font-medium">Company</th>
              <th className="py-2.5 px-3 font-medium">Role</th>
              <th className="py-2.5 px-3 font-medium">Portal</th>
              {!compact && <th className="py-2.5 px-3 font-medium">Job Link</th>}
              <th className="py-2.5 px-3 font-medium">Date</th>
              <th className="py-2.5 px-3 font-medium">Resume Version</th>
              <th className="py-2.5 px-3 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                <td className="py-2.5 px-3 text-zinc-200 font-medium whitespace-nowrap">
                  {row.company}
                </td>
                <td className="py-2.5 px-3 text-zinc-300 whitespace-nowrap">{row.role}</td>
                <td className="py-2.5 px-3 whitespace-nowrap">
                  <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300 font-mono text-[10px]">
                    {row.portal}
                  </span>
                </td>
                {!compact && (
                  <td className="py-2.5 px-3 text-primary-400 font-mono text-[11px] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      {row.jobLink}
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </span>
                  </td>
                )}
                <td className="py-2.5 px-3 text-zinc-400 font-mono text-[11px] whitespace-nowrap">
                  {row.dateApplied}
                </td>
                <td className="py-2.5 px-3 text-zinc-300 font-mono text-[11px] whitespace-nowrap">
                  {row.resumeVersion}
                </td>
                <td className="py-2.5 px-3 text-right whitespace-nowrap">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      row.status === "Screen Invite"
                        ? "bg-primary-500/15 text-primary-300 border-primary-500/30"
                        : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

