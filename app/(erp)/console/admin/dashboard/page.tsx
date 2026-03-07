'use client';

export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
  return (
    <div>
      {/* Page Header - Bootstrap 5 Style */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h1 className="page-title mb-0">Dashboard</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item active">Dashboard</li>
            </ol>
          </nav>
        </div>
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <button className="btn btn-outline-primary">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" className="me-2">
              <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l4-4m4 4v1m0-1l-4-4m4 4v1" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Export
          </button>
          <button className="btn btn-primary">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" className="me-2">
              <path d="M12 4v16m8-8H4" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Add Widget
          </button>
        </div>
      </div>

      {/* Stats Row - Bootstrap 5 Grid */}
      <div className="row g-4 mb-4">
        <div className="col-xl-3 col-md-6">
          <div className="stat-card">
            <div className="stat-icon primary">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-label">Total Revenue</div>
            <div className="stat-value" data-counter="847925" data-prefix="$">$0</div>
            <div className="stat-change positive">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M5 15l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              +18.7%
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="stat-card">
            <div className="stat-icon success">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-label">Total Orders</div>
            <div className="stat-value" data-counter="32847">0</div>
            <div className="stat-change positive">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M5 15l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              +15.3%
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="stat-card">
            <div className="stat-icon info">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="stat-label">Total Customers</div>
            <div className="stat-value" data-counter="26584">0</div>
            <div className="stat-change positive">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M5 15l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              +22.8%
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="stat-card">
            <div className="stat-icon warning">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="stat-label">Conversion Rate</div>
            <div className="stat-value" data-counter="4" data-suffix=".6%">0%</div>
            <div className="stat-change positive">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path d="M5 15l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              +21.1%
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="row g-4 mb-4">
        <div className="col-xl-8">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Revenue Overview</h5>
              <div className="dropdown">
                <button className="btn btn-sm btn-soft-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                  This Year
                </button>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><a className="dropdown-item" href="#">This Week</a></li>
                  <li><a className="dropdown-item" href="#">This Month</a></li>
                  <li><a className="dropdown-item active" href="#">This Year</a></li>
                </ul>
              </div>
            </div>
            <div className="card-body">
              <div className="chart-container">
                <canvas id="revenueChart"></canvas>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-4">
          <div className="card h-100">
            <div className="card-header">
              <h5 className="card-title mb-0">Traffic Sources</h5>
            </div>
            <div className="card-body d-flex flex-column justify-content-center">
              <div className="chart-container" style={{height: '200px'}}>
                <canvas id="trafficChart"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
