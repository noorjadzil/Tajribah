import { ref, get, set, update, remove } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js";
import { db } from "./firebase.js";
import { canWriteNode } from "./access.js";

function validateNode(nodeName) {
  if (!/^SI_[A-Z]$/.test(nodeName)) {
    throw new Error("Lokasi database harus berupa node SI_A sampai SI_Z.");
  }
}

function validateWrite(role, nodeName) {
  validateNode(nodeName);
  if (!canWriteNode(role, nodeName)) {
    throw new Error("Peran ini tidak diizinkan menulis pada " + nodeName + ".");
  }
}

// Gunakan helper ini dari modul fitur. Firebase Rules tetap menjadi pengaman sebenarnya.
export async function readNode(nodeName) {
  validateNode(nodeName);
  const snapshot = await get(ref(db, nodeName));
  return snapshot.exists() ? snapshot.val() : null;
}

export async function createOrReplace(role, nodeName, path, value) {
  validateWrite(role, nodeName);
  return set(ref(db, `${nodeName}/${path}`), value);
}

export async function updateData(role, nodeName, path, value) {
  validateWrite(role, nodeName);
  return update(ref(db, `${nodeName}/${path}`), value);
}

export async function deleteData(role, nodeName, path) {
  validateWrite(role, nodeName);
  return remove(ref(db, `${nodeName}/${path}`));
}
