import React, { useState, useEffect } from 'react';
import historyService from '../services/historyService';
import LoadingSpinner from '../components/LoadingSpinner';
import AlertMessage from '../components/AlertMessage';
import { FaTrash, FaSearch, FaFilter, FaSort, FaFileCsv, FaSync } from 'react-icons/fa';

const ScanHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [resultFilter, setResultFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('date-desc');

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await historyService.getHistory();
      setHistory(res.data || []);
      setCurrentPage(1); // Reset page on fetch
    } catch (err) {
      console.error(err);
      setError('Failed to fetch scan history log.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this scan entry from your logs permanently?')) {
      return;
    }

    try {
      setError('');
      setSuccess('');
      await historyService.deleteHistory(id);
      setHistory(history.filter(item => item.id !== id));
      setSuccess('Scan entry removed from logs successfully.');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to delete history record.');
    }
  };

  // Filter, search, and sort logic in memory
  const getFilteredHistory = () => {
    let result = [...history];

    // Search input match
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(item => 
        item.inputData?.toLowerCase().includes(term) ||
        item.scanType?.toLowerCase().includes(term) ||
        item.detectionResult?.toLowerCase().includes(term)
      );
    }

    // Scan type filter
    if (typeFilter !== 'ALL') {
      result = result.filter(item => item.scanType === typeFilter);
    }

    // Result filter
    if (resultFilter !== 'ALL') {
      result = result.filter(item => item.detectionResult === resultFilter);
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.scanDate) - new Date(a.scanDate);
      } else if (sortBy === 'date-asc') {
        return new Date(a.scanDate) - new Date(b.scanDate);
      } else if (sortBy === 'score-desc') {
        return b.riskScore - a.riskScore;
      } else if (sortBy === 'score-asc') {
        return a.riskScore - b.riskScore;
      }
      return 0;
    });

    return result;
  };

  const filteredData = getFilteredHistory();

  // Pagination bounds calculation
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Export to CSV utility
  const exportToCSV = () => {
    if (filteredData.length === 0) return;
    
    const headers = ['ID', 'Scan Date', 'Type', 'Target Input', 'Result', 'Risk Score (%)'];
    const rows = filteredData.map(item => [
      item.id,
      new Date(item.scanDate).toLocaleString(),
      item.scanType,
      `"${item.inputData.replace(/"/g, '""')}"`,
      item.detectionResult,
      item.riskScore
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `phishguard_scan_history_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return <LoadingSpinner message="Querying scan history logs..." />;
  }

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4 pb-3 border-bottom border-secondary border-opacity-10">
        <div>
          <h2 className="text-white glow-text font-monospace mb-1">SCAN RECORDS</h2>
          <p className="text-muted small mb-0">Audit history logs, filter by threat classifiers, and export indicators.</p>
        </div>
        <div className="d-flex gap-2">
          <button onClick={exportToCSV} className="btn btn-cyber-outline btn-sm font-monospace" disabled={filteredData.length === 0}>
            <FaFileCsv className="me-1" /> EXPORT REPORT
          </button>
          <button onClick={fetchHistory} className="btn btn-dark border border-secondary btn-sm font-monospace text-cyan">
            <FaSync className="me-1" /> REFRESH
          </button>
        </div>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />
      <AlertMessage type="success" message={success} onClose={() => setSuccess('')} />

      {/* Filter and search bar */}
      <div className="cyber-card mb-4 p-3">
        <div className="row g-3 align-items-center">
          {/* Search */}
          <div className="col-lg-4 col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-cyan border-end-0">
                <FaSearch />
              </span>
              <input
                type="text"
                className="form-control cyber-input border-start-0"
                placeholder="Search raw inputs or outcomes..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
          </div>

          {/* Type Filter */}
          <div className="col-lg-2 col-md-3 col-6">
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-cyan"><FaFilter className="small" /></span>
              <select
                className="form-select cyber-input border-start-0 font-monospace text-light"
                value={typeFilter}
                onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}
                style={{ backgroundSize: '12px' }}
              >
                <option value="ALL">ALL TYPES</option>
                <option value="URL">URL</option>
                <option value="MESSAGE">MESSAGE</option>
                <option value="EMAIL">EMAIL</option>
              </select>
            </div>
          </div>

          {/* Result Filter */}
          <div className="col-lg-2 col-md-3 col-6">
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-cyan"><FaFilter className="small" /></span>
              <select
                className="form-select cyber-input border-start-0 font-monospace text-light"
                value={resultFilter}
                onChange={(e) => { setResultFilter(e.target.value); setCurrentPage(1); }}
              >
                <option value="ALL">ALL OUTCOMES</option>
                <option value="SAFE">SAFE</option>
                <option value="PHISHING">PHISHING</option>
                <option value="SCAM">SCAM</option>
              </select>
            </div>
          </div>

          {/* Sorter */}
          <div className="col-lg-4 col-md-12">
            <div className="input-group">
              <span className="input-group-text bg-dark border-secondary text-cyan"><FaSort /></span>
              <select
                className="form-select cyber-input border-start-0 font-monospace text-light"
                value={sortBy}
                onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
              >
                <option value="date-desc">DATE: LATEST FIRST</option>
                <option value="date-asc">DATE: OLDEST FIRST</option>
                <option value="score-desc">RISK: HIGHEST FIRST</option>
                <option value="score-asc">RISK: LOWEST FIRST</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {filteredData.length === 0 ? (
        /* Empty Filter State */
        <div className="cyber-card text-center py-5">
          <h5 className="text-muted font-monospace mb-1">NO LOG RECORDS MATCHED</h5>
          <p className="text-muted small mb-0">Try clearing filters or running new scans to generate audit entries.</p>
        </div>
      ) : (
        /* Data Table */
        <div className="cyber-card p-0 overflow-hidden">
          <div className="table-responsive">
            <table className="table cyber-table align-middle mb-0">
              <thead>
                <tr>
                  <th style={{ width: '180px' }}>TIMESTAMP</th>
                  <th>SCAN TYPE</th>
                  <th>TARGET INPUT BODY</th>
                  <th>DETECTION RESULTS</th>
                  <th>RISK FACTOR</th>
                  <th style={{ width: '80px', textAlign: 'center' }}>REMOVE</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((scan) => {
                  const isThreat = scan.detectionResult !== 'SAFE';
                  const isMedium = scan.riskScore >= 45 && scan.riskScore < 75;
                  const dateStr = new Date(scan.scanDate).toLocaleString();

                  return (
                    <tr key={scan.id}>
                      <td className="font-monospace text-muted small">{dateStr}</td>
                      <td>
                        <span className="badge bg-secondary font-monospace">{scan.scanType}</span>
                      </td>
                      <td className="text-break font-monospace small" style={{ maxWidth: '400px' }}>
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
                        <div className="d-flex align-items-center gap-2" style={{ minWidth: '120px' }}>
                          <div className="progress w-50 bg-dark" style={{ height: '6px' }}>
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
                      <td className="text-center">
                        <button
                          onClick={() => handleDelete(scan.id)}
                          className="btn btn-outline-danger btn-sm border-0"
                          style={{ transition: 'var(--transition)' }}
                          title="Delete permanently"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-between align-items-center p-3 border-top border-secondary border-opacity-10 bg-dark bg-opacity-20">
              <span className="text-muted small font-monospace">
                Showing logs {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData.length)} of {filteredData.length} records
              </span>
              <nav>
                <ul className="pagination pagination-sm mb-0">
                  <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => paginate(currentPage - 1)}>Prev</button>
                  </li>
                  {[...Array(totalPages).keys()].map(num => (
                    <li key={num + 1} className={`page-item ${currentPage === num + 1 ? 'active' : ''}`}>
                      <button className="page-link font-monospace" onClick={() => paginate(num + 1)}>
                        {num + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => paginate(currentPage + 1)}>Next</button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScanHistory;
