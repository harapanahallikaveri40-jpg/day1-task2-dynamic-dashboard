// Sample dashboard data. Change or add users here to test the dashboard.
const users = [
  { name: "Aarav Sharma", email: "aarav@example.com", role: "Admin", status: "Active" },
  { name: "Diya Patel", email: "diya@example.com", role: "Editor", status: "Active" },
  { name: "Rohan Kumar", email: "rohan@example.com", role: "User", status: "Inactive" },
  { name: "Ananya Rao", email: "ananya@example.com", role: "User", status: "Active" },
  { name: "Kabir Singh", email: "kabir@example.com", role: "Editor", status: "Inactive" },
  { name: "Meera Nair", email: "meera@example.com", role: "User", status: "Active" },
  { name: "Ishaan Verma", email: "ishaan@example.com", role: "User", status: "Active" },
  { name: "Sara Khan", email: "sara@example.com", role: "Admin", status: "Inactive" }
];

const searchInput = document.getElementById("searchInput");
const statusFilter = document.getElementById("statusFilter");
const userTable = document.getElementById("userTable");
const noResults = document.getElementById("noResults");
const resultsCount = document.getElementById("resultsCount");

function updateSummary() {
  const active = users.filter(user => user.status === "Active").length;
  document.getElementById("totalUsers").textContent = users.length;
  document.getElementById("activeUsers").textContent = active;
  document.getElementById("inactiveUsers").textContent = users.length - active;
}

function renderUsers() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm);
    const matchesStatus =
      selectedStatus === "all" || user.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  userTable.innerHTML = filteredUsers.map(user => `
    <tr>
      <td class="user-name">${escapeHTML(user.name)}</td>
      <td>${escapeHTML(user.email)}</td>
      <td>${escapeHTML(user.role)}</td>
      <td><span class="status ${user.status.toLowerCase()}">${user.status}</span></td>
    </tr>
  `).join("");

  noResults.hidden = filteredUsers.length !== 0;
  resultsCount.textContent =
    `Showing ${filteredUsers.length} of ${users.length} users`;
}

// Escape text before inserting sample data into the table.
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#039;"
  })[character]);
}

searchInput.addEventListener("input", renderUsers);
statusFilter.addEventListener("change", renderUsers);

updateSummary();
renderUsers();
