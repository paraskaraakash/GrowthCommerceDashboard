import React, { useMemo } from 'react';

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });

export default function SalesChart({ transactions }) {
  const weeklySales = useMemo(() => {
    const weeks = [
      { label: 'Nov 1–7', start: 1, end: 7 },
      { label: 'Nov 8–14', start: 8, end: 14 },
      { label: 'Nov 15–21', start: 15, end: 21 },
      { label: 'Nov 22–30', start: 22, end: 30 }
    ];
    return weeks.map((week) => ({
      ...week,
      total: transactions.filter((item) => {
        const day = Number(item.date.slice(-2));
        return day >= week.start && day <= week.end && item.status === 'Paid';
      }).reduce((sum, item) => sum + item.amount, 0)
    }));
  }, [transactions]);
  const total = weeklySales.reduce((sum, item) => sum + item.total, 0);
  const maxValue = Math.max(...weeklySales.map((item) => item.total), 1);

  return (
    <section className="analytics-panel" aria-labelledby="sales-chart-title">
      <div className="analytics-heading">
        <div>
          <h2 id="sales-chart-title">Sales performance</h2>
          <p className="panel-subtitle">Weekly paid transaction value · November 2026</p>
        </div>
        <span className="chart-legend"><span aria-hidden="true" /> Paid sales</span>
      </div>
      <div className="chart-total-card">
        <div><span>Total paid sales</span><strong>{currency.format(total)}</strong></div>
        <span>November 2026</span>
      </div>
      <div className="horizontal-chart" role="img" aria-label={`Weekly paid sales: ${weeklySales.map((item) => `${item.label}: ${currency.format(item.total)}`).join('; ')}`}>
        {weeklySales.map((item) => (
          <div className="horizontal-chart-row" key={item.label}>
            <span className="horizontal-chart-label">{item.label}</span>
            <div className="horizontal-chart-track"><div className="horizontal-chart-bar" style={{ width: `${Math.max((item.total / maxValue) * 100, 1)}%` }} /></div>
            <strong className="horizontal-chart-value">{currency.format(item.total)}</strong>
          </div>
        ))}
      </div>
      <p className="chart-footnote">Sales are calculated from Paid transactions only · 4 weeks</p>
    </section>
  );
}
