import React, { useMemo, useState } from 'react';
import metrics from '../metrics.json';
import transactions from '../transactions.json';
import MetricCard from './MetricCard.jsx';
import SalesChart from './SalesChart.jsx';
import TransactionTable from './TransactionTable.jsx';

export default function DashboardLayout() {
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('latest');
  const [darkMode, setDarkMode] = useState(false);

  const filteredTransactions = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const matching = transactions.filter((item) => {
      const matchesSearch = !query || item.id.toLowerCase().includes(query) || item.product.toLowerCase().includes(query);
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
    return [...matching].sort((a, b) => sortOrder === 'latest' ? b.date.localeCompare(a.date) || b.id.localeCompare(a.id) : a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  }, [searchTerm, statusFilter, sortOrder]);

  function resetFilters() {
    setSearchTerm('');
    setStatusFilter('All');
    setSortOrder('latest');
  }

  return (
    <div className={`app-shell${darkMode ? ' theme-dark' : ''}`} data-theme={darkMode ? 'dark' : 'light'}>
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#overview" aria-label="Growth Commerce home">
          <img src="/growth-mark.svg" alt="" className="brand-mark" />
          <span className="brand-copy"><span className="brand-name">GROWTH</span><span className="brand-caption">Commerce / Admin</span></span>
        </a>
        <nav className="desktop-navigation" aria-label="Workspace navigation">
          <a className="navigation-link active" href="#overview" aria-current="page"><span className="navigation-indicator" aria-hidden="true" />Overview</a>
          <p className="navigation-section-label">Sales workspace</p>
        </nav>
      </aside>

      <div className="mobile-topbar">
        <a className="brand mobile-brand" href="#overview" aria-label="Growth Commerce home">
          <img src="/growth-mark.svg" alt="" className="brand-mark" />
          <span className="brand-copy"><span className="brand-name">GROWTH</span><span className="brand-caption">Commerce / Admin</span></span>
        </a>
        <button type="button" className="menu-toggle" aria-expanded={navigationOpen} aria-controls="mobile-navigation" aria-label={navigationOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setNavigationOpen((open) => !open)}>
          <span /><span /><span />
        </button>
        <nav className="mobile-navigation" id="mobile-navigation" aria-label="Workspace navigation" hidden={!navigationOpen}>
          <a href="#overview" aria-current="page" onClick={() => setNavigationOpen(false)}>Overview</a>
        </nav>
      </div>

      <main className="main-content" id="overview">
        <header className="page-header">
          <div><p className="eyebrow">GROWTH COMMERCE</p><h1>Sales overview</h1><p className="page-subtitle">November 2026 <span aria-hidden="true">/</span> All transactions</p></div>
          <div className="header-actions"><div className="period-chip"><span className="period-dot" aria-hidden="true" />Reporting period: November 2026</div><button className="theme-toggle" type="button" onClick={() => setDarkMode((value) => !value)} aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'} title={darkMode ? 'Light mode' : 'Dark mode'}>{darkMode ? '☀' : '☾'}</button></div>
        </header>

        <section className="metrics-grid" aria-label="Sales summary metrics">
          {metrics.map((metric) => <div className="metric-grid-item" key={metric.label}><MetricCard label={metric.label} value={metric.value} /></div>)}
        </section>

        <SalesChart transactions={transactions} />

        <section className="filters-panel" aria-labelledby="filters-heading">
          <div className="filters-title"><h2 id="filters-heading">Transactions</h2><p className="panel-subtitle">Search orders and filter by payment status</p></div>
          <div className="filter-controls">
            <label className="search-control"><span>Search transactions</span><input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search product or order ID" /></label>
            <label className="status-control"><span>Payment status</span><select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="All">All statuses</option><option value="Paid">Paid</option><option value="Pending">Pending</option><option value="Refunded">Refunded</option>
            </select></label>
            <button className="reset-button" type="button" onClick={resetFilters} disabled={!searchTerm && statusFilter === 'All' && sortOrder === 'latest'}>Reset filters</button>
          </div>
          <p className="filter-result" aria-live="polite">Showing {filteredTransactions.length} of {transactions.length} transactions</p>
        </section>

        <TransactionTable transactions={filteredTransactions} sortOrder={sortOrder} onSortChange={setSortOrder} />
        <footer className="page-footer"><span>Growth Commerce Admin</span><span>November 2026 reporting · Sample dashboard data</span></footer>
      </main>
    </div>
  );
}
