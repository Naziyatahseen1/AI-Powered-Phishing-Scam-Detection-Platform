import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import historyService from '../services/historyService';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import { FaShieldAlt, FaLink, FaCommentSlash, FaEnvelopeOpenText, FaHistory, FaCheckCircle, FaExclamationTriangle, FaSearch } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await historyService.getHistory();
      setHistory(res.data || []);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch dashboard metrics. Please reload.');
    } finally {
      setLoading(false);
    }
  };

  // Compute analytics from scan history
  const totalScans = history.length;
  const safeScans = history.filter(item => item.detectionResult === 'SAFE').length;
  
  const phishingUrls = history.filter(item => item.scanType === 'URL' && item.detectionResult === 'PHISHING').length;
  const scamMessages = history.filter(item => item.scanType === 'MESSAGE' && item.detectionResult === 'SCAM').length;
  const emailPhishing = history.filter(item => item.scanType === 'EMAIL' && item.detectionResult === 'PHISHING').length;

  const totalThreats = phishingUrls + scamMessages + emailPhishing;
  const riskAlerts = history.filter(item => item.riskScore >= 75).length;

  // Process data for Doughnut chart (Threat Breakdown)
  const doughnutData = {
    labels: ['Safe Scans', 'Phishing URLs', 'Scam Messages', 'Phishing Emails'],
    datasets: [
      {
        data: [safeScans, phishingUrls, scamMessages, emailPhishing],
        backgroundColor: [
          '#39ff14', // Safe - Neon Green
          '#ff0055', // Phishing - Neon Pink
          '#ffb703', // Scam - Warning Yellow
          '#7b2cbf'  // Email - Purple Accent
        ],
        borderColor: '#0a1426',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#8d99ae',
          font: { family: 'Space Grotesk' }
        }
      }
    }
  };

  // Process data for Line chart (Daily Scan Count over last 7 days)
  const getDailyScanActivity = () => {
    const counts = {};
    const last7Days = [];
    
    // Initialize last 7 days with 0
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      last7Days.push(dateStr);
      counts[dateStr] = 0;
    }

    // Populate counts from history
    history.forEach(item => {
      const scanDate = new Date(item.scanDate);
      const dateStr = scanDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
      if (counts[dateStr] !== undefined) {
        counts[dateStr] += 1;
      }
    });

    return {
      labels: last7Days,
      data: last7Days.map(day => counts[day])
    };
  };

  const activityData = getDailyScanActivity();

  const lineData = {
    labels: activityData.labels,
    datasets: [
      {
        label: 'Scans Performed',
        data: activityData.data,
        borderColor: '#00f0ff',
        backgroundColor: 'rgba(0, 240, 255, 0.1)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#00f0ff',
        pointHoverRadius: 7,
      }
    ]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#8d99ae' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#8d99ae', stepSize: 1 },
        beginAtZero: true
      }
    }
  };

  if (loading) {
    return <LoadingSpinner message="Calculating dashboard statistics..." />;
  }

  return (
    <div className="container-fluid p-4">
      
      {/* Dashboard Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-10">
        <div>
          <h2 className="text-white glow-text font-monospace mb-1">DASHBOARD</h2>
          <p className="text-muted small mb-0">System metrics for operator: <span className="text-cyan font-monospace">{user?.name}</span></p>
        </div>
        <div className="d-flex gap-2">
          <Link to="/detect/url" className="btn btn-cyber-primary py-2 font-monospace btn-sm">
            <FaLink className="me-1" /> SCAN URL
          </Link>
          <Link to="/detect/message" className="btn btn-cyber-outline py-2 font-monospace btn-sm">
            <FaCommentSlash className="me-1" /> SCAN MESSAGE
          </Link>
        </div>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      {/* Metrics Row */}
      <div className="row g-4 mb-4">
        <div className="col-xl-3 col-sm-6">
          <StatCard
            title="Total Scans Logged"
            value={totalScans}
            icon={FaHistory}
            color="cyan"
            description="Overall scanning operations"
          />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard
            title="Safe Detections"
            value={safeScans}
            icon={FaCheckCircle}
            color="green"
            description={`${totalScans > 0 ? Math.round((safeScans / totalScans) * 100) : 0}% of overall checks`}
          />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard
            title="Threat Vectors Blocked"
            value={totalThreats}
            icon={FaExclamationTriangle}
            color="pink"
            description={`Phishing/scam incidents captured`}
          />
        </div>
        <div className="col-xl-3 col-sm-6">
          <StatCard
            title="Critical Risk Alerts"
            value={riskAlerts}
            icon={FaShieldAlt}
            color="warning"
            description="Scans with risk score >= 75%"
          />
        </div>
      </div>

      {totalScans === 0 ? (
        /* Empty State */
        <div className="cyber-card text-center p-5 mt-4">
          <FaShieldAlt className="fs-1 text-cyan glow-text mb-3" />
          <h4>No Scan Activity Logged</h4>
          <p className="text-muted mx-auto" style={{ maxWidth: '500px' }}>
            To generate reports, run a suspicious URL, SMS text, or email body scan using the detection console.
          </p>
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Link to="/detect/url" className="btn btn-cyber-primary font-monospace">
              <FaLink className="me-2" /> SCAN SUSPICIOUS URL
            </Link>
            <Link to="/detect/email" className="btn btn-cyber-outline font-monospace">
              <FaEnvelopeOpenText className="me-2" /> SCAN PHISHING EMAIL
            </Link>
          </div>
        </div>
      ) : (
        /* Charts & History Sneak-peek */
        <>
          <div className="row g-4 mb-4">
            {/* Scan Activity Chart */}
            <div className="col-lg-8">
              <div className="cyber-card h-100">
                <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-3">
                  DAILY INFERENCE ANALYSIS
                </h5>
                <div style={{ height: '300px' }}>
                  <Line data={lineData} options={lineOptions} />
                </div>
              </div>
            </div>

            {/* Threat Distribution Chart */}
            <div className="col-lg-4">
              <div className="cyber-card h-100">
                <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-3">
                  THREAT CLASSIFICATIONS
                </h5>
                <div className="d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
                  {totalThreats === 0 && safeScans === 0 ? (
                    <span className="text-muted small">Insufficient data</span>
                  ) : (
                    <Doughnut data={doughnutData} options={doughnutOptions} />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Recent Scans */}
          <div className="cyber-card">
            <div className="d-flex align-items-center justify-content-between border-bottom border-secondary border-opacity-10 pb-2 mb-3">
              <h5 className="font-monospace text-cyan mb-0">RECENT AUDITS</h5>
              <Link to="/history" className="text-cyan text-decoration-none font-monospace small hover-cyan">
                View all logs
              </Link>
            </div>
            
            <div className="table-responsive">
              <table className="table cyber-table align-middle">
                <thead>
                  <tr>
                    <th>SCAN DATE</th>
                    <th>TYPE</th>
                    <th>TARGET INPUT</th>
                    <th>RESULT</th>
                    <th>RISK LEVEL</th>
                  </tr>
                </thead>
                <tbody>
                  {history.slice(0, 5).map((scan) => {
                    const isThreat = scan.detectionResult !== 'SAFE';
                    const isMedium = scan.riskScore >= 45 && scan.riskScore < 75;
                    const date = new Date(scan.scanDate).toLocaleString();

                    return (
                      <tr key={scan.id}>
                        <td className="font-monospace text-muted small">{date}</td>
                        <td>
                          <span className="badge bg-secondary font-monospace">{scan.scanType}</span>
                        </td>
                        <td className="text-truncate font-monospace" style={{ maxWidth: '280px' }}>
                          {scan.inputData}
                        </td>
                        <td>
                          <span className={`badge ${
                            scan.detectionResult === 'SAFE' 
                              ? 'badge-safe' 
                              : scan.detectionResult === 'SCAM' 
                                ? 'badge-suspicious' 
                                : 'badge-threat'
                          }`}>
                            {scan.detectionResult}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="progress w-75 bg-dark" style={{ height: '6px' }}>
                              <div 
                                className={`progress-bar ${isThreat ? (isMedium ? 'bg-warning' : 'bg-danger') : 'bg-success'}`}
                                style={{ width: `${scan.riskScore}%` }}
                              ></div>
                            </div>
                            <span className="font-monospace small" style={{
                              color: isThreat ? (isMedium ? 'var(--neon-warning)' : 'var(--neon-pink)') : 'var(--neon-green)'
                            }}>
                              {scan.riskScore}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

    </div>
  );
};

export default UserDashboard;
