"use client";

import { CheckCircle2, ExternalLink, FileSpreadsheet, ShieldCheck } from "lucide-react";

const trackerRows = [
  {
    company: "GridCore Energy",
    role: "Electrical Engineer",
    portal: "Workday",
    jobLink: "myworkdayjobs.com/...",
    dateApplied: "Dec 04",
    resumeVersion: "Elec_Power_v3.pdf",
    status: "Applied",
  },
  {
    company: "Summit Civil & Build",
    role: "Construction Engineer",
    portal: "Greenhouse",
    jobLink: "boards.greenhouse.io/...",
    dateApplied: "Dec 04",
    resumeVersion: "Const_PM_v2.docx",
    status: "Applied",
  },
  {
    company: "Apex Manufacturing",
    role: "Mechanical Engineer",
    portal: "Lever",
    jobLink: "jobs.lever.co/...",
    dateApplied: "Dec 03",
    resumeVersion: "Mech_CAD_v4.pdf",
    status: "Screen Invite",
  },
  {
    company: "CloudScale Systems",
    role: "CS / IT Systems Analyst",
    portal: "iCIMS",
    jobLink: "careers.icims.com/...",
    dateApplied: "Dec 03",
    resumeVersion: "CS_IT_v2.pdf",
    status: "Applied",
  },
  {
    company: "Northstar Logistics",
    role: "Supply Chain & BA",
    portal: "Workday",
    jobLink: "myworkdayjobs.com/...",
    dateApplied: "Dec 02",
    resumeVersion: "Supply_BA_v2.docx",
    status: "Applied",
  },
];

export function TrackerPreview({ compact = false }: { compact?: boolean }) {
  const rows = compact ? trackerRows.slice(0, 4) : trackerRows;

  return (
    <div className="bg-zinc-950/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl">
      {/* Google Sheets-style Top Bar */}
      <div className="bg-zinc-900/90 border-b border-white/10 px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <div className="text-xs font-semibold text-white truncate">
              Live Application Tracker
            </div>
            <div className="text-[11px] text-zinc-400 font-mono truncate">
              24/7 Google Sheet · Human-submitted
            </div>
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono uppercase tracking-wider shrink-0">
          <ShieldCheck className="w-3 h-3" />
          No Bots
        </div>
      </div>

      {/* Mobile Card List (Full Mode Only — Zero Horizontal Scroll on Phones) */}
      {!compact && (
        <div className="md:hidden divide-y divide-white/10">
          {rows.map((row, idx) => (
            <div key={idx} className="p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white">{row.company}</div>
                  <div className="text-xs text-zinc-300 mt-0.5">{row.role}</div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${
                    row.status === "Screen Invite"
                      ? "bg-primary-500/15 text-primary-300 border-primary-500/30"
                      : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                  }`}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {row.status}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300">
                  {row.portal}
                </span>
                <span className="text-zinc-400">{row.dateApplied}</span>
                <span className="text-zinc-300">{row.resumeVersion}</span>
                <span className="inline-flex items-center gap-1 text-primary-400">
                  {row.jobLink}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Desktop / Compact Table */}
      <div className={compact ? "overflow-hidden" : "hidden md:block overflow-x-auto"}>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-black/60 border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
              <th className="py-2 px-3 font-medium">
                {compact ? (
                  <>
                    <span className="sm:hidden">Company &amp; Role</span>
                    <span className="hidden sm:inline">Company</span>
                  </>
                ) : (
                  "Company"
                )}
              </th>
              <th className={`py-2 px-3 font-medium ${compact ? "hidden sm:table-cell" : ""}`}>
                Role
              </th>
              {!compact && <th className="py-2 px-3 font-medium">Portal</th>}
              {!compact && <th className="py-2 px-3 font-medium">Job Link</th>}
              {!compact && <th className="py-2 px-3 font-medium">Date</th>}
              {!compact && <th className="py-2 px-3 font-medium">Resume Version</th>}
              {compact && <th className="py-2 px-3 font-medium hidden sm:table-cell">Portal</th>}
              <th className="py-2 px-3 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                <td className="py-2.5 px-3 text-zinc-200 font-medium">
                  <div>{row.company}</div>
                  {compact && (
                    <div className="sm:hidden text-[11px] font-normal text-zinc-400 mt-0.5">
                      {row.role} · {row.portal}
                    </div>
                  )}
                </td>
                <td className={`py-2.5 px-3 text-zinc-300 ${compact ? "hidden sm:table-cell" : ""}`}>
                  {row.role}
                </td>
                {!compact && (
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300 font-mono text-[10px]">
                      {row.portal}
                    </span>
                  </td>
                )}
                {!compact && (
                  <td className="py-2.5 px-3 text-primary-400 font-mono text-[11px] whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      {row.jobLink}
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </span>
                  </td>
                )}
                {!compact && (
                  <td className="py-2.5 px-3 text-zinc-400 font-mono text-[11px] whitespace-nowrap">
                    {row.dateApplied}
                  </td>
                )}
                {!compact && (
                  <td className="py-2.5 px-3 text-zinc-300 font-mono text-[11px] whitespace-nowrap">
                    {row.resumeVersion}
                  </td>
                )}
                {compact && (
                  <td className="py-2.5 px-3 hidden sm:table-cell whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300 font-mono text-[10px]">
                      {row.portal}
                    </span>
                  </td>
                )}
                <td className="py-2.5 px-3 text-right whitespace-nowrap align-top sm:align-middle">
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
