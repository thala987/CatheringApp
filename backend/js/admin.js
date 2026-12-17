// Utility: Format Rupiah
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// Utility: Konfirmasi Hapus
function confirmDelete(pesan = "Yakin ingin menghapus data ini?") {
  return confirm(pesan);
}

// Utility: Fitur Pencarian Global di Tabel
function setupSearch(inputId, tableId) {
  const input = document.getElementById(inputId);
  if (!input) return;
  
  input.addEventListener("input", function(e) {
    const filter = e.target.value.toLowerCase();
    const rows = document.querySelectorAll(`#${tableId} tbody tr`);
    
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(filter) ? "" : "none";
    });
  });
}