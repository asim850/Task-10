export const exportToCSV = (transactions) => {
  if (transactions.length === 0) return;

  const headers = ["Date", "Category", "Description", "Type", "Amount"];

  const rows = transactions.map(t => [
    new Date(t.date).toLocaleDateString(),
    t.category,
    `"${t.description || ''}"`,
    t.type,
    t.amount
  ]);

  const csvContent = [headers, ...rows]
    .map(e => e.join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  link.setAttribute("href", url);
  link.setAttribute("download", `finance_report_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};