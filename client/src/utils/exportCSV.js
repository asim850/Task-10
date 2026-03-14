// client/src/utils/exportCSV.js
export const exportToCSV = (transactions) => {
  if (transactions.length === 0) return;

  // 1. Define Headers
  const headers = ["Date", "Category", "Description", "Type", "Amount"];
  
  // 2. Format Rows
  const rows = transactions.map(t => [
    new Date(t.date).toLocaleDateString(),
    t.category,
    `"${t.description || ''}"`, // Wrap description in quotes to handle commas
    t.type,
    t.amount
  ]);

  // 3. Combine into String
  const csvContent = [headers, ...rows]
    .map(e => e.join(","))
    .join("\n");

  // 4. Create Download Link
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