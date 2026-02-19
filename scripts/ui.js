// ui.js - main interface logic
import { getRecords, addRecord, updateRecords } from "./state.js";
import { validate } from "./validators.js";
import { compileRegex, highlight } from "./search.js";

const form = document.getElementById("form");
const table = document.getElementById("table");
const stats = document.getElementById("stats");
const search = document.getElementById("search");
const errorBox = document.getElementById("error");

// render table + stats
function render() {
  const recs = getRecords();
  table.innerHTML = "<tr><th>Description</th><th>Amount</th><th>Category</th><th>Date</th></tr>";
  recs.forEach(r => {
    table.innerHTML += `<tr>
      <td>${r.description}</td>
      <td>${r.amount}</td>
      <td>${r.category}</td>
      <td>${r.date}</td>
    </tr>`;
  });
  stats.innerHTML = `Total: ${recs.length}, Sum: ${recs.reduce((a,b)=>a+Number(b.amount),0).toFixed(2)}`;
}

// add transaction
form.addEventListener("submit", e => {
  e.preventDefault();
  errorBox.innerHTML = "";
  const r = {
    id: Date.now(),
    description: form.description.value.trim(),
    amount: form.amount.value.trim(),
    category: form.category.value.trim(),
    date: form.date.value.trim(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  let errors = [];
  if (!validate("description", r.description)) errors.push("Description cannot start or end with spaces.");
  if (!validate("amount", r.amount)) errors.push("Amount must be a valid number with up to 2 decimal places (e.g., 45, 45.5, or 45.50).");
  if (!validate("date", r.date)) errors.push("Date must be in YYYY-MM-DD format (e.g., 2025-09-25).");
  if (!validate("category", r.category)) errors.push("Category must contain only letters, spaces, or hyphens.");

  if (errors.length === 0) {
    addRecord(r);
    render();   // ensures table updates
    form.reset();
  } else {
    errorBox.innerHTML = errors.map(e => `<p style='color:red'>${e}</p>`).join("");
  }
});

// search
search.addEventListener("input", () => {
  const re = compileRegex(search.value);
  const recs = getRecords();
  table.innerHTML = "<tr><th>Description</th><th>Amount</th><th>Category</th><th>Date</th></tr>";
  recs.forEach(r => {
    table.innerHTML += `<tr>
      <td>${highlight(r.description,re)}</td>
      <td>${highlight(r.amount,re)}</td>
      <td>${highlight(r.category,re)}</td>
      <td>${highlight(r.date,re)}</td>
    </tr>`;
  });
});

// sorting
document.getElementById("sortDate").addEventListener("click", () => {
  const recs = getRecords().sort((a,b)=> new Date(a.date)-new Date(b.date));
  updateRecords(recs); render();
});
document.getElementById("sortDesc").addEventListener("click", () => {
  const recs = getRecords().sort((a,b)=> a.description.localeCompare(b.description));
  updateRecords(recs); render();
});
document.getElementById("sortAmount").addEventListener("click", () => {
  const recs = getRecords().sort((a,b)=> Number(a.amount)-Number(b.amount));
  updateRecords(recs); render();
});

// export JSON
document.getElementById("export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(getRecords(),null,2)], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "finance.json"; a.click();
});

// import JSON
document.getElementById("import").addEventListener("change", e => {
  const file =
