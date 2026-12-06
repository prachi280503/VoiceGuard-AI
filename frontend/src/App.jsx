
import { useState } from "react";
import {
  ShieldCheck, LayoutDashboard, Phone, FileText,
  Settings, Search, Bell, ShieldAlert, Activity,
  CheckCircle, AlertTriangle, Menu, ArrowUpRight,
  Clock, Lock, ScanSearch, Send, Loader2, XCircle
} from "lucide-react";

import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, PieChart,
  Pie, Cell
} from "recharts";

import "./App.css";

// Backend URL
const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://127.0.0.1:8000";

// Demo chart data
const weeklyData = [
  { day: "Mon", calls: 120, risks: 18 },
  { day: "Tue", calls: 180, risks: 25 },
  { day: "Wed", calls: 145, risks: 20 },
  { day: "Thu", calls: 230, risks: 38 },
  { day: "Fri", calls: 190, risks: 29 },
  { day: "Sat", calls: 280, risks: 42 },
  { day: "Sun", calls: 210, risks: 31 }
];

const initialCalls = [
  {
    id: "CALL-003",
    type: "PII Detected",
    score: 35,
    level: "Medium",
    status: "Review"
  },
  {
    id: "CALL-002",
    type: "Credential Request",
    score: 65,
    level: "High",
    status: "Blocked"
  },
  {
    id: "CALL-001",
    type: "Multiple Violations",
    score: 95,
    level: "Critical",
    status: "Blocked"
  },
  {
    id: "CALL-004",
    type: "No Violations",
    score: 10,
    level: "Low",
    status: "Compliant"
  }
];

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Call Analysis", icon: Phone },
  { label: "Risk Monitoring", icon: ShieldAlert },
  { label: "Audit Logs", icon: FileText },
  { label: "Compliance", icon: ShieldCheck },
  { label: "Settings", icon: Settings }
];

function App() {
  const [active, setActive] = useState("Overview");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [search, setSearch] = useState("");

  // Backend integration states
  const [transcript, setTranscript] = useState("");
  const [disclosure, setDisclosure] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [calls, setCalls] = useState(initialCalls);

  // Real analysis statistics
  const [totalAnalyzed, setTotalAnalyzed] = useState(0);
  const [piiCount, setPiiCount] = useState(0);
  const [violationCount, setViolationCount] = useState(0);
  const [compliantCount, setCompliantCount] = useState(0);

  const filteredCalls = calls.filter((call) =>
    `${call.id} ${call.type} ${call.level}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // CONNECT FRONTEND TO FASTAPI
  const analyzeCall = async (e) => {
    e.preventDefault();

    if (!transcript.trim()) {
      setError("Please enter a call transcript first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    const callId =
      "CALL-" + Date.now().toString().slice(-6);

    try {
      const response = await fetch(
        `${API_URL}/api/v1/analyze`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            call_id: callId,
            transcript: transcript.trim(),
            mandatory_disclosure_present: disclosure
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail
            ? typeof data.detail === "string"
              ? data.detail
              : JSON.stringify(data.detail)
            : `Backend error: ${response.status}`
        );
      }

      setResult(data);

      // Update recent calls using actual backend results
      const violations = data.policy_violations || [];
      const piiTypes = data.pii_types || [];

      const detection = [
        ...(data.pii_detected ? ["PII Detected"] : []),
        ...violations
      ];

      const level = data.risk_level || "Unknown";

      const status = data.compliance_passed
        ? "Compliant"
        : "Review";

      const newCall = {
        id: data.call_id || callId,
        type: detection.length
          ? detection.join(", ")
          : "No Violations",
        score: data.risk_score ?? 0,
        level: level,
        status: status
      };

      setCalls((previous) => [
        newCall,
        ...previous
      ]);

      setTotalAnalyzed((previous) => previous + 1);

      if (data.pii_detected) {
        setPiiCount((previous) => previous + 1);
      }

      if (violations.length > 0) {
        setViolationCount((previous) => previous + 1);
      }

      if (data.compliance_passed) {
        setCompliantCount((previous) => previous + 1);
      }

    } catch (err) {
      console.error("Analysis error:", err);

      setError(
        err.message ||
        "Unable to connect to the backend. Check whether FastAPI is running."
      );

    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: "New Calls Analyzed",
      value: totalAnalyzed,
      icon: Phone,
      color: "blue"
    },
    {
      title: "PII Detected",
      value: piiCount,
      icon: ScanSearch,
      color: "purple"
    },
    {
      title: "Policy Violations",
      value: violationCount,
      icon: ShieldAlert,
      color: "orange"
    },
    {
      title: "Compliant Calls",
      value: compliantCount,
      icon: CheckCircle,
      color: "green"
    }
  ];

  const riskData = result
    ? [
        {
          name: "Low",
          value: result.risk_level === "LOW" ? 100 : 0,
          color: "#22c55e"
        },
        {
          name: "Medium",
          value: result.risk_level === "MEDIUM" ? 100 : 0,
          color: "#f59e0b"
        },
        {
          name: "High",
          value: result.risk_level === "HIGH" ||
                 result.risk_level === "CRITICAL" ? 100 : 0,
          color: "#ef4444"
        }
      ]
    : [
        { name: "Low", value: 62, color: "#22c55e" },
        { name: "Medium", value: 25, color: "#f59e0b" },
        { name: "High", value: 13, color: "#ef4444" }
      ];

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "mobile-open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>

          <div>
            <h2>VoiceGuard<span>AI</span></h2>
            <small>INTELLIGENT COMPLIANCE</small>
          </div>
        </div>

        <div className="workspace">
          <div className="workspace-dot" />
          <div>
            <strong>Workspace</strong>
            <small>Enterprise Plan</small>
          </div>
        </div>

        <p className="nav-heading">MAIN MENU</p>

        <nav>
          {navItems.map(({ label, icon: Icon }) => (
            <button
              key={label}
              className={`nav-item ${
                active === label ? "active" : ""
              }`}
              onClick={() => {
                setActive(label);
                setMobileMenu(false);
              }}
            >
              <Icon size={19} />
              <span>{label}</span>

              {label === "Call Analysis" && (
                <span className="nav-count">
                  {calls.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="security-card">
            <Lock size={20} />
            <strong>System protected</strong>

            <p>
              Your monitoring system is active and secure.
            </p>

            <span>
              <i /> All systems operational
            </span>
          </div>

          <div className="profile">
            <div className="avatar">VG</div>

            <div>
              <strong>Admin User</strong>
              <small>Administrator</small>
            </div>

            <Settings size={17} />
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">

          <div className="topbar-left">

            <button
              className="mobile-toggle"
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              <Menu />
            </button>

            <div>
              <p className="breadcrumb">
                Workspace / <span>{active}</span>
              </p>

              <h1>{active}</h1>
            </div>

          </div>

          <div className="topbar-actions">

            <div className="system-status">
              <i /> System Live
            </div>

            <button className="icon-button">
              <Search size={19} />
            </button>

            <button className="icon-button notification">
              <Bell size={19} />
              <i />
            </button>

            <div className="top-avatar">VG</div>

          </div>
        </header>

        <div className="dashboard">

          {/* WELCOME */}
          <section className="welcome-row">

            <div>
              <h2>
                Welcome back, Admin <span>👋</span>
              </h2>

              <p>
                Here's what's happening with your AI compliance monitoring today.
              </p>
            </div>

            <div className="date-label">
              <Clock size={15} />
              Live monitoring dashboard
            </div>

          </section>

          {/* REAL BACKEND ANALYSIS */}
          <section className="panel" style={{ padding: 24, marginBottom: 25 }}>

            <div className="panel-heading">
              <div>
                <h3>AI Call Analysis</h3>
                <p>
                  Analyze call transcripts using the VoiceGuard AI backend.
                </p>
              </div>

              <ShieldCheck size={23} color="#22c55e" />
            </div>

            <form onSubmit={analyzeCall}>

              <label
                style={{
                  display: "block",
                  marginBottom: 10,
                  fontWeight: 600
                }}
              >
                Call Transcript
              </label>

              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Paste your call transcript here..."
                rows={5}
                style={{
                  width: "100%",
                  padding: 16,
                  background: "#0f172a",
                  color: "#ffffff",
                  border: "1px solid #34415a",
                  borderRadius: 10,
                  resize: "vertical",
                  fontSize: 14,
                  boxSizing: "border-box",
                  outline: "none",
                  marginBottom: 15
                }}
              />

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 18,
                  cursor: "pointer"
                }}
              >
                <input
                  type="checkbox"
                  checked={disclosure}
                  onChange={(e) => setDisclosure(e.target.checked)}
                />

                Mandatory disclosure is present
              </label>

              <button
                type="submit"
                disabled={loading}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  padding: "12px 22px",
                  borderRadius: 9,
                  border: "none",
                  background: "#4169e1",
                  color: "white",
                  fontWeight: 600,
                  cursor: loading ? "wait" : "pointer",
                  opacity: loading ? 0.7 : 1
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Analyze Call
                  </>
                )}
              </button>

            </form>

            {/* ERROR MESSAGE */}
            {error && (
              <div style={{
                marginTop: 18,
                padding: 14,
                borderRadius: 9,
                background: "#451b27",
                color: "#fca5a5"
              }}>
                <AlertTriangle
                  size={17}
                  style={{ display: "inline", marginRight: 8 }}
                />
                {error}
              </div>
            )}

            {/* ACTUAL BACKEND RESPONSE */}
            {result && (
              <div style={{
                marginTop: 24,
                padding: 20,
                borderRadius: 12,
                background: "#101b2c",
                border: "1px solid #34415a"
              }}>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 12
                }}>
                  <h3>Analysis Results</h3>

                  <span className={`level ${
                    (result.risk_level || "low").toLowerCase()
                  }`}>
                    {result.risk_level} RISK
                  </span>
                </div>

                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: 14,
                  marginTop: 20
                }}>

                  <div>
                    <small>Call ID</small>
                    <h3>{result.call_id}</h3>
                  </div>

                  <div>
                    <small>Risk Score</small>
                    <h3>{result.risk_score}/100</h3>
                  </div>

                  <div>
                    <small>PII Detected</small>
                    <h3>{result.pii_detected ? "Yes" : "No"}</h3>
                  </div>

                  <div>
                    <small>Compliance</small>
                    <h3>
                      {result.compliance_passed ? "Passed" : "Failed"}
                    </h3>
                  </div>

                </div>

                <div style={{ marginTop: 20 }}>
                  <strong>PII Types</strong>

                  <p>
                    {(result.pii_types || []).join(", ") || "None detected"}
                  </p>
                </div>

                <div style={{ marginTop: 15 }}>
                  <strong>Policy Violations</strong>

                  <ul>
                    {(result.policy_violations || []).length > 0
                      ? result.policy_violations.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))
                      : <li>No policy violations detected.</li>
                    }
                  </ul>
                </div>

                <div style={{ marginTop: 15 }}>
                  <strong>Invariant Validation</strong>

                  <p>
                    {result.invariants_passed
                      ? "All invariants passed."
                      : "Invariant validation failed."}
                  </p>

                  {(result.invariant_errors || []).map((item, index) => (
                    <p key={index}>{String(item)}</p>
                  ))}
                </div>

                <div style={{ marginTop: 15 }}>
                  <strong>Audit Record</strong>

                  <p>
                    {result.audit_record_created
                      ? "Audit record successfully created."
                      : "Audit record was not created."}
                  </p>
                </div>

                <div style={{
                  marginTop: 15,
                  display: "flex",
                  alignItems: "center",
                  gap: 8
                }}>
                  {result.compliance_passed
                    ? <CheckCircle color="#22c55e" />
                    : <XCircle color="#ef4444" />
                  }

                  <strong>
                    {result.compliance_passed
                      ? "Compliance checks passed"
                      : "Compliance checks require attention"}
                  </strong>
                </div>

              </div>
            )}

          </section>

          {/* STATISTICS */}
          <section className="stats-grid">

            {stats.map(({ title, value, icon: Icon, color }) => (
              <div className="stat-card" key={title}>

                <div className="stat-top">
                  <span>{title}</span>

                  <div className={`stat-icon ${color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h2>{value}</h2>

                <div className="stat-footer">
                  <span className="positive">
                    Actual API results
                  </span>
                </div>

              </div>
            ))}

          </section>

          {/* CHARTS */}
          <section className="charts-grid">

            <div className="panel traffic-panel">

              <div className="panel-heading">
                <div>
                  <h3>Call Activity Overview</h3>
                  <p>Sample call volume and detected risks</p>
                </div>

                <select defaultValue="7 days">
                  <option>7 days</option>
                  <option>30 days</option>
                </select>
              </div>

              <div className="chart-legend">
                <span><i className="legend-blue" /> Total calls</span>
                <span><i className="legend-purple" /> Detected risks</span>
              </div>

              <div className="chart">

                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>

                    <defs>
                      <linearGradient
                        id="callsGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#5687ff" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#5687ff" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient
                        id="riskGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#a78bfa" stopOpacity={0.25} />
                        <stop offset="100%" stopColor="#a78bfa" stopOpacity={0} />
                      </linearGradient>
                    </defs>

                    <CartesianGrid
                      stroke="#273044"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="day"
                      stroke="#778399"
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      stroke="#778399"
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip
                      contentStyle={{
                        background: "#151e2e",
                        border: "1px solid #34415a",
                        borderRadius: 10
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="calls"
                      stroke="#5687ff"
                      fill="url(#callsGradient)"
                      strokeWidth={2.5}
                    />

                    <Area
                      type="monotone"
                      dataKey="risks"
                      stroke="#a78bfa"
                      fill="url(#riskGradient)"
                      strokeWidth={2.5}
                    />

                  </AreaChart>
                </ResponsiveContainer>

              </div>
            </div>

            <div className="panel risk-panel">

              <div className="panel-heading">
                <div>
                  <h3>Risk Distribution</h3>
                  <p>Latest risk category</p>
                </div>
              </div>

              <div className="donut-wrap">

                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={riskData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={67}
                      outerRadius={91}
                      paddingAngle={5}
                      stroke="none"
                    >
                      {riskData.map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={entry.color}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="donut-center">
                  <strong>
                    {result ? result.risk_score : "100%"}
                  </strong>
                  <small>
                    {result ? "Risk score" : "Sample data"}
                  </small>
                </div>

              </div>

              <div className="risk-legend">
                {riskData.map(item => (
                  <div key={item.name}>
                    <span>
                      <i style={{ background: item.color }} />
                      {item.name}
                    </span>
                    <strong>{item.value}%</strong>
                  </div>
                ))}
              </div>

            </div>

          </section>

          {/* RECENT CALLS */}
          <section className="bottom-grid">

            <div className="panel calls-panel">

              <div className="panel-heading calls-heading">

                <div>
                  <h3>Recent Call Analysis</h3>
                  <p>Latest processed voice interactions</p>
                </div>

                <button
                  className="view-all"
                  onClick={() => setActive("Call Analysis")}
                >
                  View all <ArrowUpRight size={15} />
                </button>

              </div>

              <div className="table-search">
                <Search size={16} />

                <input
                  placeholder="Search calls..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <div className="table-scroll">

                <table>
                  <thead>
                    <tr>
                      <th>CALL ID</th>
                      <th>DETECTION</th>
                      <th>RISK SCORE</th>
                      <th>LEVEL</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>

                  <tbody>

                    {filteredCalls.map(call => (
                      <tr key={call.id}>

                        <td className="call-id">{call.id}</td>
                        <td>{call.type}</td>
                        <td>{call.score}/100</td>

                        <td>
                          <span className={`level ${
                            call.level.toLowerCase()
                          }`}>
                            {call.level}
                          </span>
                        </td>

                        <td>
                          <span className={`status ${
                            call.status.toLowerCase()
                          }`}>
                            {call.status}
                          </span>
                        </td>

                      </tr>
                    ))}

                    {filteredCalls.length === 0 && (
                      <tr>
                        <td colSpan="5" className="empty-state">
                          No matching calls found.
                        </td>
                      </tr>
                    )}

                  </tbody>
                </table>

              </div>

            </div>

            {/* SECURITY OVERVIEW */}
            <div className="panel activity-panel">

              <div className="panel-heading">
                <div>
                  <h3>Security Overview</h3>
                  <p>Monitoring health</p>
                </div>

                <Activity size={19} color="#22c55e" />
              </div>

              <div className="security-item">
                <div className="security-item-icon purple">
                  <ScanSearch />
                </div>

                <div>
                  <strong>PII Detection</strong>
                  <small>Personal data monitoring</small>
                </div>

                <CheckCircle className="check" size={18} />
              </div>

              <div className="security-item">
                <div className="security-item-icon orange">
                  <ShieldAlert />
                </div>

                <div>
                  <strong>Policy Engine</strong>
                  <small>Rule validation active</small>
                </div>

                <CheckCircle className="check" size={18} />
              </div>

              <div className="security-item">
                <div className="security-item-icon blue">
                  <Lock />
                </div>

                <div>
                  <strong>Risk Engine</strong>
                  <small>Risk scoring operational</small>
                </div>

                <CheckCircle className="check" size={18} />
              </div>

              <div className="security-banner">
                <ShieldCheck size={22} />

                <div>
                  <strong>Protection Active</strong>
                  <p>Monitoring modules configured.</p>
                </div>
              </div>

            </div>

          </section>

          <footer>
            <span>© 2026 VoiceGuard AI. All rights reserved.</span>
            <span>
              <i /> Secure AI Compliance Monitoring
            </span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default App;
