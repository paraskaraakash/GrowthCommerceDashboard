import React, { useId } from 'react';

const money = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
const date = new Intl.DateTimeFormat('en-IN', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function escapeCsvValue(value) {
  const text = String(value ?? '');
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadTransactionsCsv(transactions) {
  const headers = ['Transaction ID', 'Date', 'Product', 'Quantity', 'Amount (INR)', 'Payment Status'];
  const rows = transactions.map((item) => [
    item.id,
    item.date,
    item.product,
    item.quantity,
    item.amount,
    item.status,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'growth-commerce-transactions.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export default function TransactionTable({ transactions, sortOrder, onSortChange }) {
  const captionId = useId();

  return (
    <section className="transaction-panel" aria-labelledby="transaction-heading">
      <div className="panel-heading">
        <div>
          <h2 id="transaction-heading">Transaction log</h2>
          <p className="panel-subtitle">{transactions.length} matching records</p>
        </div>
        <button
          className="download-button"
          type="button"
          onClick={() => downloadTransactionsCsv(transactions)}
          disabled={transactions.length === 0}
          aria-label={`Download ${transactions.length} displayed transactions as CSV`}
        >
          <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
            <path d="M10 2.75v9m0 0 3.25-3.25M10 11.75 6.75 8.5M3.5 13.25v2A1.25 1.25 0 0 0 4.75 16.5h10.5a1.25 1.25 0 0 0 1.25-1.25v-2" />
          </svg>
          Download CSV
        </button>
      </div>
      <div className="table-toolbar">
        <label className="sort-control"><span>Sort by</span><select value={sortOrder} onChange={(event) => onSortChange(event.target.value)} aria-label="Sort transactions"><option value="latest">Latest first</option><option value="oldest">Oldest first</option></select></label>
      </div>
      <p className="table-hint" id={`${captionId}-hint`}>
        Swipe horizontally to view all transaction fields
      </p>
      <div
        className="table-scroll"
        role="region"
        aria-label="Transaction records; scroll horizontally to view all six columns"
        tabIndex="0"
        aria-describedby={`${captionId}-hint`}
      >
        <table>
          <caption className="visually-hidden" id={captionId}>
            November 2026 transaction records, latest first
          </caption>
          <thead>
            <tr>
              <th scope="col" className="id-column">ID</th>
              <th scope="col" className="date-column">Date</th>
              <th scope="col" className="product-column">Product</th>
              <th scope="col" className="quantity-column">Qty</th>
              <th scope="col" className="amount-column">Amount</th>
              <th scope="col" className="status-column">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.length ? transactions.map((item) => (
              <tr key={item.id}>
                <td className="transaction-id">{item.id}</td>
                <td>{date.format(new Date(`${item.date}T00:00:00Z`))}</td>
                <td>{item.product}</td>
                <td>{item.quantity}</td>
                <td className="amount-cell">{money.format(item.amount)}</td>
                <td>
                  <span className={`status-badge status-${item.status.toLowerCase()}`}>
                    <span className="status-dot" aria-hidden="true" />{item.status}
                  </span>
                </td>
              </tr>
            )) : (
              <tr>
                <td className="empty-state" colSpan="6">
                  No transactions match these filters. Try changing your search or status.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
