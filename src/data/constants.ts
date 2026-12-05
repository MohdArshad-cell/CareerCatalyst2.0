export const atsStandardLogs = [
  { text: "Scanning two_column_canva_resume.pdf...", type: "info", delay: 500 },
  { text: "[WARN] Multi-column table layout detected.", type: "warn", delay: 1200 },
  { text: "[ERROR] Keyword 'SQL' skipped in sidebar.", type: "error", delay: 2000 },
  { text: "[ERROR] Keyword 'KPI Reporting' not parsed.", type: "error", delay: 2800 },
  { text: "Calculating Workday ATS Match Score...", type: "info", delay: 3500 },
  { text: "RESULT: 12% Match. Auto-Filtered.", type: "error", delay: 4500 },
];

export const atsOptimizedLogs = [
  { text: "Scanning Business_Analyst_ATS.docx...", type: "info", delay: 500 },
  { text: "[SUCCESS] Clean single-column structure verified.", type: "success", delay: 1200 },
  { text: "[SUCCESS] Parsed keyword 'SQL' (4 matches).", type: "success", delay: 1800 },
  { text: "[SUCCESS] Parsed keyword 'KPI Reporting' (3 matches).", type: "success", delay: 2400 },
  { text: "Calculating Workday ATS Match Score...", type: "info", delay: 3200 },
  { text: "RESULT: 96% Match. Ready for Recruiter Review.", type: "success", delay: 4200 },
];
