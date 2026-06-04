// Excel Exporter Utility - Outputs Excel-compatible CSV spreadsheet of registered users

export const exportUsersToExcel = () => {
  const rawUsers = localStorage.getItem('retainiq_users');
  let users = [];
  
  try {
    users = rawUsers ? JSON.parse(rawUsers) : [];
  } catch (e) {
    console.error("Error parsing registered users:", e);
  }

  // Fallback: If no users registered yet, export the active session or some sample users
  if (users.length === 0) {
    const rawSession = localStorage.getItem('retainiq_session');
    if (rawSession) {
      try {
        const sessionUser = JSON.parse(rawSession);
        users = [sessionUser];
      } catch (e) {}
    } else {
      // Default sample user
      users = [{
        name: 'Siddharth R.',
        email: 'siddharth.r@retainiq.ai',
        brand: 'All Brands',
        registeredAt: new Date().toISOString()
      }];
    }
  }

  // Build CSV content
  const headers = ['Name', 'Email Address', 'Default Brand Context', 'Registration Date (Local)'];
  const csvRows = [
    headers.join(','),
    ...users.map(u => {
      const name = `"${(u.name || '').replace(/"/g, '""')}"`;
      const email = `"${(u.email || '').replace(/"/g, '""')}"`;
      const brand = `"${(u.brand || 'All Brands').replace(/"/g, '""')}"`;
      const date = `"${new Date(u.registeredAt || Date.now()).toLocaleString()}"`;
      return [name, email, brand, date].join(',');
    })
  ];

  // UTF-8 BOM characters (\uFEFF) force Microsoft Excel to parse special characters correctly as UTF-8
  const csvContent = "\uFEFF" + csvRows.join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  // Programmatically trigger browser download
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", "retainiq_registered_users.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
