// state.js - handles records in localStorage
const KEY = "financeRecords";

// get all records
export function getRecords() {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
}

// add one record
export function addRecord(record) {
  const recs = getRecords();
  recs.push(record);
  localStorage.setItem(KEY, JSON.stringify(recs));
}

// replace all records
export function updateRecords(records) {
  localStorage.setItem(KEY, JSON.stringify(records));
}

