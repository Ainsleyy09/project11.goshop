//PRODUK
// Array Produk
let produkToko = [
    { id: 1, nama: "Beras Premium 5kg", harga: 65000, stok: 20 },
    { id: 2, nama: "Gula Pasir 1kg", harga: 15000, stok: 50 },
    { id: 3, nama: "Minyak Goreng 1L", harga: 18000, stok: 30 },
    { id: 4, nama: "Telur Ayam 1kg", harga: 28000, stok: 40 },
    { id: 5, nama: "Susu Bubuk 400g", harga: 55000, stok: 15 },
    { id: 6, nama: "Mie Instan Goreng", harga: 3000, stok: 100 },
    { id: 7, nama: "Mie Instan Kuah", harga: 3000, stok: 80 },
    { id: 8, nama: "Kopi Sachet", harga: 2000, stok: 200 },
    { id: 9, nama: "Teh Celup 25pcs", harga: 12000, stok: 25 },
    { id: 10, nama: "Garam Halus 500g", harga: 4000, stok: 60 }
];


// Render Tabel
function tampilkanProduk() {
    const tbody = document.getElementById("produk");
    tbody.innerHTML = "";
    produkToko.forEach((p, i) => {
        tbody.innerHTML += `
  <tr>
    <td style="padding:8px; text-align: center;">${p.id}</td>
    <td style="padding:8px;">${p.nama}</td>
    <td style="padding:8px; text-align: center;">Rp ${p.harga.toLocaleString()}</td>
    <td style="padding:8px; text-align: center;">${p.stok}</td>
    <td style="padding:8px; text-align:center;">
      <button class="btn btn-sm btn-warning" onclick="openEditForm(${i})">Edit</button>
    </td>
    <td style="padding:8px; text-align:center;">
      <button class="btn btn-sm btn-danger" onclick="hapusProduk(${i})">Hapus</button>
    </td>
  </tr>
`;
    });
}

// Tambah Produk
function tambahProduk(nama, harga, stok) {
    const newId = produkToko.length > 0 ? produkToko[produkToko.length - 1].id + 1 : 1;
    produkToko.push({ id: newId, nama, harga: Number(harga), stok: Number(stok) });
    tampilkanProduk();
}

// Hapus Produk
function hapusProduk(index) {
    if (confirm("Apakah anda yakin ingin menghapus produk ini?")) {
        produkToko.splice(index, 1);
        tampilkanProduk();
    }
}

// Modal Tambah
function openAddForm() {
    document.getElementById("modalTitle").innerText = "Tambah Produk";
    document.getElementById("editIndex").value = "";
    document.getElementById("produkForm").reset();
}

// Modal Edit
function openEditForm(index) {
    const p = produkToko[index];
    document.getElementById("modalTitle").innerText = "Edit Produk";
    document.getElementById("editIndex").value = index;
    document.getElementById("nama").value = p.nama;
    document.getElementById("harga").value = p.harga;
    document.getElementById("stok").value = p.stok;
    new bootstrap.Modal(document.getElementById('produkModal')).show();
}

// Submit Form
document.getElementById("produkForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const index = document.getElementById("editIndex").value;
    const newData = {
        nama: document.getElementById("nama").value,
        harga: document.getElementById("harga").value,
        stok: document.getElementById("stok").value
    };

    if (index === "") {
        tambahProduk(newData.nama, newData.harga, newData.stok);
    } else {
        produkToko[index].nama = newData.nama;
        produkToko[index].harga = Number(newData.harga);
        produkToko[index].stok = Number(newData.stok);
    }
    bootstrap.Modal.getInstance(document.getElementById('produkModal')).hide();
    tampilkanProduk();
});

tampilkanProduk();

