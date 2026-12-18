"use strict";

const STORE_KEY = "basic-crm.contacts";

/** @typedef {{id:string,name:string,email:string,phone:string,company:string,status:string,notes:string}} Contact */

/** @returns {Contact[]} */
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return []; // corrupt storage: start empty rather than crash the app
  }
}

/** @param {Contact[]} contacts */
function save(contacts) {
  localStorage.setItem(STORE_KEY, JSON.stringify(contacts));
}

let contacts = load();

const form = document.getElementById("contact-form");
const idField = document.getElementById("contact-id");
const formTitle = document.getElementById("form-title");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const search = document.getElementById("search");
const body = document.getElementById("contacts-body");
const emptyState = document.getElementById("empty-state");
const countEl = document.getElementById("count");

const FIELDS = ["name", "email", "phone", "company", "status", "notes"];

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

function render() {
  const q = search.value.trim().toLowerCase();
  const rows = contacts
    .filter((c) =>
      !q ||
      [c.name, c.email, c.company].some((v) => v && v.toLowerCase().includes(q))
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  countEl.textContent = String(contacts.length);
  emptyState.hidden = contacts.length > 0;
  body.innerHTML = rows
    .map(
      (c) => `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(c.email)}</td>
        <td>${escapeHtml(c.phone)}</td>
        <td>${escapeHtml(c.company)}</td>
        <td><span class="badge ${escapeHtml(c.status)}">${escapeHtml(c.status)}</span></td>
        <td class="row-actions">
          <button data-edit="${c.id}">Edit</button>
          <button data-del="${c.id}" class="del">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

function resetForm() {
  form.reset();
  idField.value = "";
  formTitle.textContent = "Add contact";
  saveBtn.textContent = "Save contact";
  cancelBtn.hidden = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  if (!name) return;

  const data = {};
  for (const f of FIELDS) data[f] = document.getElementById(f).value.trim();

  if (idField.value) {
    const c = contacts.find((c) => c.id === idField.value);
    if (c) Object.assign(c, data);
  } else {
    contacts.push({ id: crypto.randomUUID(), ...data });
  }
  save(contacts);
  resetForm();
  render();
});

cancelBtn.addEventListener("click", resetForm);
search.addEventListener("input", render);

body.addEventListener("click", (e) => {
  const editId = e.target.getAttribute("data-edit");
  const delId = e.target.getAttribute("data-del");

  if (editId) {
    const c = contacts.find((c) => c.id === editId);
    if (!c) return;
    idField.value = c.id;
    for (const f of FIELDS) document.getElementById(f).value = c[f] || "";
    formTitle.textContent = "Edit contact";
    saveBtn.textContent = "Update contact";
    cancelBtn.hidden = false;
    document.getElementById("name").focus();
  }

  if (delId) {
    if (!confirm("Delete this contact?")) return;
    contacts = contacts.filter((c) => c.id !== delId);
    save(contacts);
    if (idField.value === delId) resetForm();
    render();
  }
});

render();
