import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import { FaUserShield, FaUsers, FaGlobe, FaKey, FaHistory, FaPlus, FaTrash, FaShieldAlt, FaChartLine } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Data states
  const [users, setUsers] = useState([]);
  const [scans, setScans] = useState([]);
  const [blacklist, setBlacklist] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  // Form states
  const [newDomain, setNewDomain] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);

  useEffect(() => {
    loadAllAdminData();
  }, []);

  const loadAllAdminData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const [usersRes, scansRes, blacklistRes, keywordsRes, auditRes] = await Promise.all([
        adminService.getUsers(),
        adminService.getAllScans(),
        adminService.getBlacklist(),
        adminService.getKeywords(),
        adminService.getAuditLogs()
      ]);

      setUsers(usersRes.data || []);
      setScans(scansRes.data || []);
      setBlacklist(blacklistRes.data || []);
      setKeywords(keywordsRes.data || []);
      setAuditLogs(auditRes.data || []);

    } catch (err) {
      console.error(err);
      setError('Failed to fetch administrator console metrics. Verify connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDomain = async (e) => {
    e.preventDefault();
    if (!newDomain.trim()) return;

    try {
      setFormSubmitting(true);
      setError('');
      setSuccess('');
      const res = await adminService.addDomain(newDomain.trim());
      setBlacklist([res.data, ...blacklist]);
      setNewDomain('');
      setSuccess(`Domain host "${res.data.domain}" added to blacklist.`);
      
      // Reload audit logs to show action
      const auditRes = await adminService.getAuditLogs();
      setAuditLogs(auditRes.data || []);
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to blacklist domain.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteDomain = async (id, domainName) => {
    if (!window.confirm(`Remove ${domainName} from blacklist dictionary?`)) return;

    try {
      setError('');
      setSuccess('');
      await adminService.deleteBlacklist(id);
      setBlacklist(blacklist.filter(item => item.id !== id));
      setSuccess(`Domain "${domainName}" removed from blacklist.`);
      
      const auditRes = await adminService.getAuditLogs();
      setAuditLogs(auditRes.data || []);
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete blacklisted domain.');
    }
  };

  const handleAddKeyword = async (e) => {
    e.preventDefault();
    if (!newKeyword.trim()) return;

    try {
      setFormSubmitting(true);
      setError('');
      setSuccess('');
      const res = await adminService.addKeyword(newKeyword.trim());
      setKeywords([res.data, ...keywords]);
      setNewKeyword('');
      setSuccess(`Keyword token "${res.data.keyword}" added to scam vocabulary.`);
      
      const auditRes = await adminService.getAuditLogs();
      setAuditLogs(auditRes.data || []);

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to register keyword.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleDeleteKeyword = async (id, word) => {
    if (!window.confirm(`Delete "${word}" token from scam dictionary?`)) return;

    try {
      setError('');
      setSuccess('');
      await adminService.deleteKeyword(id);
      setKeywords(keywords.filter(item => item.id !== id));
      setSuccess(`Keyword "${word}" deleted from database dictionary.`);
      
      const auditRes = await adminService.getAuditLogs();
      setAuditLogs(auditRes.data || []);

      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete keyword.');
    }
  };

  // Compute metrics
  const activeUsersCount = users.length;
  const scansCount = scans.length;
  const blacklistedCount = blacklist.length;
  const keywordsCount = keywords.length;

  // Chart 1: Daily Scans (Last 7 Days)
  const getDailyScansData = () => {
    const counts = {};
    const labels = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      labels.push(dateStr);
      counts[dateStr] = 0;
    }
    scans.forEach(scan => {
      const dateStr = new Date(scan.scanDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      if (counts[dateStr] !== undefined) {
        counts[dateStr]++;
      }
    });
    return { labels, data: labels.map(day => counts[day]) };
  };

  const dailyScans = getDailyScansData();
  const lineChartData = {
    labels: dailyScans.labels,
    datasets: [{
      label: 'System Scans',
      data: dailyScans.data,
      borderColor: '#00f0ff',
      backgroundColor: 'rgba(0, 240, 255, 0.1)',
      tension: 0.3,
      fill: true
    }]
  };

  // Chart 2: Threat Statistics (Doughnut)
  const safeCount = scans.filter(s => s.detectionResult === 'SAFE').length;
  const phishingCount = scans.filter(s => s.detectionResult === 'PHISHING').length;
  const scamCount = scans.filter(s => s.detectionResult === 'SCAM').length;
  const doughnutChartData = {
    labels: ['Safe Scans', 'Phishing Cases', 'Scam Messages'],
    datasets: [{
      data: [safeCount, phishingCount, scamCount],
      backgroundColor: ['#39ff14', '#ff0055', '#ffb703'],
      borderColor: '#0a1426',
      borderWidth: 2,
    }]
  };

  // Chart 3: User Activity (Bar Chart of Scan Counts per User)
  const getUserActivityData = () => {
    const counts = {};
    scans.forEach(scan => {
      const name = scan.user?.name || scan.user?.email || `User #${scan.user?.id || 'Unknown'}`;
      counts[name] = (counts[name] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6); // Top 6
    return {
      labels: sorted.map(e => e[0]),
      data: sorted.map(e => e[1])
    };
  };

  const userActivity = getUserActivityData();
  const barChartData = {
    labels: userActivity.labels,
    datasets: [{
      label: 'Scan Inferences',
      data: userActivity.data,
      backgroundColor: 'rgba(123, 44, 191, 0.65)',
      borderColor: '#7b2cbf',
      borderWidth: 1
    }]
  };

  if (loading) {
    return <LoadingSpinner message="Decrypting administrator tables..." />;
  }

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-10">
        <div>
          <h2 className="text-white glow-text font-monospace mb-1">ADMIN CONTROL PANEL</h2>
          <p className="text-muted small mb-0">System configuration center, dictionary indexes, blacklist parameters, and user logs.</p>
        </div>
        <button onClick={loadAllAdminData} className="btn btn-cyber-outline btn-sm font-monospace">
          SYNC REGISTRY
        </button>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />
      <AlertMessage type="success" message={success} onClose={() => setSuccess('')} />

      {/* Metric Summaries */}
      <div className="row g-4 mb-4">
        <div className="col-xl-3 col-sm-6">
          <StatCard title="OPERATORS ONLINE" value={activeUsersCount} icon={FaUsers} color="cyan" description="Registered user accounts" />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard title="SYSTEM-WIDE SCANS" value={scansCount} icon={FaHistory} color="purple" description="Total scanned assets logged" />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard title="BLACKLISTED HOSTS" value={blacklistedCount} icon={FaGlobe} color="pink" description="Domains blocked at firewall" />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard title="VOCABULARY TOKENS" value={keywordsCount} icon={FaKey} color="warning" description="Dictionary phishing tokens" />
        </div>
      </div>

      {/* Tabs */}
      <div className="cyber-card mb-4 p-0 overflow-hidden">
        <div className="d-flex flex-wrap bg-dark bg-opacity-40 border-bottom border-secondary border-opacity-10 font-monospace">
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'overview' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('overview')}
          >
            Metrics Overview
          </button>
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'users' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('users')}
          >
            Users Registry ({activeUsersCount})
          </button>
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'scans' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('scans')}
          >
            All Scans ({scansCount})
          </button>
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'blacklist' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('blacklist')}
          >
            Blacklisted Domains ({blacklistedCount})
          </button>
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'keywords' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('keywords')}
          >
            Scam Vocabulary ({keywordsCount})
          </button>
          <button 
            className={`btn border-0 rounded-0 px-4 py-3 text-uppercase ${activeTab === 'audits' ? 'btn-cyber-primary text-black fw-bold' : 'text-muted'}`} 
            onClick={() => setActiveTab('audits')}
          >
            Audit Trails ({auditLogs.length})
          </button>
        </div>

        <div className="p-4 bg-dark bg-opacity-10">
          
          {/* TAB 1: Overview */}
          {activeTab === 'overview' && (
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="cyber-card p-3" style={{ background: 'rgba(5,10,20,0.4)', height: '320px' }}>
                  <h6 className="text-cyan font-monospace border-bottom border-secondary border-opacity-10 pb-2 mb-3">GLOBAL THREAT CLASSIFICATION</h6>
                  <div className="d-flex align-items-center justify-content-center h-75">
                    {scansCount === 0 ? <span className="text-muted">No scan data registered.</span> : (
                      <Doughnut data={doughnutChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#8d99ae', font: { family: 'Space Grotesk' } } } } }} />
                    )}
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="cyber-card p-3" style={{ background: 'rgba(5,10,20,0.4)', height: '320px' }}>
                  <h6 className="text-cyan font-monospace border-bottom border-secondary border-opacity-10 pb-2 mb-3">SYSTEM INFERENCE DENSITY</h6>
                  <div className="h-75">
                    <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#8d99ae' } }, y: { ticks: { color: '#8d99ae', stepSize: 1 } } } }} />
                  </div>
                </div>
              </div>
              <div className="col-12">
                <div className="cyber-card p-3" style={{ background: 'rgba(5,10,20,0.4)', height: '320px' }}>
                  <h6 className="text-cyan font-monospace border-bottom border-secondary border-opacity-10 pb-2 mb-3">TOP OPERATORS ACTIVITY volume</h6>
                  <div className="h-75">
                    <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#8d99ae' } }, y: { ticks: { color: '#8d99ae', stepSize: 1 } } } }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Users Registry */}
          {activeTab === 'users' && (
            <div className="table-responsive">
              <table className="table cyber-table align-middle">
                <thead>
                  <tr>
                    <th>USER ID</th>
                    <th>OPERATOR NAME</th>
                    <th>SECURE EMAIL</th>
                    <th>ROLES ACCREDITED</th>
                    <th>REGISTRY TIMESTAMP</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td className="font-monospace text-muted small">{u.id}</td>
                      <td className="fw-bold text-white font-monospace">{u.name}</td>
                      <td className="font-monospace text-cyan">{u.email}</td>
                      <td>
                        <span className={`badge ${u.role === 'ADMIN' ? 'bg-info text-dark' : 'bg-secondary text-light'} font-monospace`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="font-monospace text-muted small">{new Date(u.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 3: All Scans */}
          {activeTab === 'scans' && (
            <div className="table-responsive">
              <table className="table cyber-table align-middle">
                <thead>
                  <tr>
                    <th>TIMESTAMP</th>
                    <th>OPERATOR</th>
                    <th>TYPE</th>
                    <th>TARGET INPUT</th>
                    <th>DECISION</th>
                    <th>RISK FACTOR</th>
                  </tr>
                </thead>
                <tbody>
                  {scans.map(s => {
                    const isThreat = s.detectionResult !== 'SAFE';
                    const isMedium = s.riskScore >= 45 && s.riskScore < 75;
                    return (
                      <tr key={s.id}>
                        <td className="font-monospace text-muted small">{new Date(s.scanDate).toLocaleString()}</td>
                        <td className="font-monospace text-light small">
                          {s.user?.name || s.user?.email || `ID: ${s.user?.id || 'Unknown'}`}
                        </td>
                        <td><span className="badge bg-secondary font-monospace">{s.scanType}</span></td>
                        <td className="text-truncate font-monospace small" style={{ maxWidth: '250px' }}>{s.inputData}</td>
                        <td>
                          <span className={`badge ${s.detectionResult === 'SAFE' ? 'badge-safe' : s.detectionResult === 'SCAM' ? 'badge-suspicious' : 'badge-threat'}`}>
                            {s.detectionResult}
                          </span>
                        </td>
                        <td>
                          <span className="font-monospace small fw-bold" style={{ color: isThreat ? (isMedium ? 'var(--neon-warning)' : 'var(--neon-pink)') : 'var(--neon-green)' }}>
                            {s.riskScore}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* TAB 4: Blacklisted Domains */}
          {activeTab === 'blacklist' && (
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="cyber-card p-3 bg-dark bg-opacity-20">
                  <h6 className="font-monospace text-cyan mb-3">BLACKLIST SUSPICIOUS HOST</h6>
                  <form onSubmit={handleAddDomain}>
                    <div className="mb-3">
                      <label className="form-label font-monospace text-muted small">DOMAIN HOSTNAME</label>
                      <input
                        type="text"
                        className="form-control cyber-input"
                        placeholder="e.g. login-verify-secure.com"
                        value={newDomain}
                        onChange={(e) => setNewDomain(e.target.value)}
                        disabled={formSubmitting}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-cyber-danger w-100 font-monospace d-flex align-items-center justify-content-center gap-2" disabled={formSubmitting}>
                      <FaPlus /> {formSubmitting ? 'UPDATING FIREWALL...' : 'BLACKLIST DOMAIN'}
                    </button>
                  </form>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="table-responsive">
                  <table className="table cyber-table align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>BLACKLISTED HOSTNAME</th>
                        <th>ADDED TIMESTAMP</th>
                        <th className="text-center" style={{ width: '80px' }}>REMOVE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {blacklist.map(item => (
                        <tr key={item.id}>
                          <td className="font-monospace text-muted small">{item.id}</td>
                          <td className="font-monospace text-white fw-bold">{item.domain}</td>
                          <td className="font-monospace text-muted small">{new Date(item.createdAt).toLocaleString()}</td>
                          <td className="text-center">
                            <button onClick={() => handleDeleteDomain(item.id, item.domain)} className="btn btn-outline-danger btn-sm border-0">
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: Phishing Keywords */}
          {activeTab === 'keywords' && (
            <div className="row g-4">
              <div className="col-lg-4">
                <div className="cyber-card p-3 bg-dark bg-opacity-20">
                  <h6 className="font-monospace text-cyan mb-3">REGISTER SCAM TERMINOLOGY</h6>
                  <form onSubmit={handleAddKeyword}>
                    <div className="mb-3">
                      <label className="form-label font-monospace text-muted small">KEYWORD PHRASE</label>
                      <input
                        type="text"
                        className="form-control cyber-input"
                        placeholder="e.g. verify your credit card"
                        value={newKeyword}
                        onChange={(e) => setNewKeyword(e.target.value)}
                        disabled={formSubmitting}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-cyber-primary w-100 font-monospace d-flex align-items-center justify-content-center gap-2" disabled={formSubmitting}>
                      <FaPlus /> {formSubmitting ? 'RECOMPILING TERMS...' : 'REGISTER TOKEN'}
                    </button>
                  </form>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="table-responsive">
                  <table className="table cyber-table align-middle">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>SCAM WORD / TOKEN</th>
                        <th>ADDED TIMESTAMP</th>
                        <th className="text-center" style={{ width: '80px' }}>REMOVE</th>
                      </tr>
                    </thead>
                    <tbody>
                      {keywords.map(item => (
                        <tr key={item.id}>
                          <td className="font-monospace text-muted small">{item.id}</td>
                          <td className="font-monospace text-warning fw-bold">{item.keyword}</td>
                          <td className="font-monospace text-muted small">{new Date(item.createdAt).toLocaleString()}</td>
                          <td className="text-center">
                            <button onClick={() => handleDeleteKeyword(item.id, item.keyword)} className="btn btn-outline-danger btn-sm border-0">
                              <FaTrash />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Audit Logs */}
          {activeTab === 'audits' && (
            <div className="table-responsive">
              <table className="table cyber-table align-middle">
                <thead>
                  <tr>
                    <th>LOG ID</th>
                    <th>PERFORMED BY</th>
                    <th>ACTION REGISTERED</th>
                    <th>METADATA / DETAILS</th>
                    <th>TIMESTAMP</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map(log => (
                    <tr key={log.id}>
                      <td className="font-monospace text-muted small">{log.id}</td>
                      <td className="font-monospace text-info small">{log.performedBy}</td>
                      <td className="font-monospace text-white fw-bold"><span className="badge bg-secondary border border-info border-opacity-25">{log.action}</span></td>
                      <td className="font-monospace text-light small text-break" style={{ maxWidth: '300px' }}>{log.details}</td>
                      <td className="font-monospace text-muted small">{new Date(log.createdAt).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
