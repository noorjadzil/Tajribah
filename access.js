// UID ini mengikuti identitas yang pernah disepakati dalam percakapan.
// Verifikasi kembali di Firebase Authentication sebelum aplikasi dipakai operasional.
export const USER_IDS = Object.freeze({
  ADMIN: "kOYfhlF5bAMINcLwEH1xBy8yYJm2",
  PETUGAS: "gPBQSnKv1GQRcWKal1pRnPZsDoq2"
});

export function getUserRole(user) {
  if (!user) return null;
  if (user.uid === USER_IDS.ADMIN) return "Admin";
  if (user.uid === USER_IDS.PETUGAS) return "Petugas";
  return "Tidak memiliki akses";
}

export function canWriteNode(role, nodeName) {
  if (!/^SI_[A-Z]$/.test(nodeName)) return false;
  const letter = nodeName.slice(-1);
  if (role === "Admin") return true;
  return role === "Petugas" && letter >= "A" && letter <= "M";
}
