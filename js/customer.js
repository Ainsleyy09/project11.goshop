let customerData = [
    { nama: "Aisyah", alamat: "Jl. Kenangan, Palembang", telp: "088283334765", email: "ichacaa09@gmail.com" },
    { nama: "Tiara", alamat: "Jl. Anggrek, Palembang", telp: "088788996544", email: "tiaraa@gmail.com" },
    { nama: "Pavita", alamat: "Jl. Mawar, Palembang", telp: "081213456576", email: "pavitaa@gmail.com" },
    { nama: "Budi", alamat: "Jl. Melati, Palembang", telp: "081234567890", email: "budi123@gmail.com" },
    { nama: "Sinta", alamat: "Jl. Cendana, Palembang", telp: "082198765432", email: "sinta.palembang@gmail.com" },
    { nama: "Rizky", alamat: "Jl. Merdeka, Palembang", telp: "087812345678", email: "rizky88@gmail.com" },
    { nama: "Dewi", alamat: "Jl. Pahlawan, Palembang", telp: "089912345678", email: "dewi.lestari@gmail.com" },
    { nama: "Andi", alamat: "Jl. Veteran, Palembang", telp: "085612345678", email: "andi.santoso@gmail.com" },
    { nama: "Nina", alamat: "Jl. Rajawali, Palembang", telp: "081367890123", email: "nina_rahma@gmail.com" }
  ];

  function renderCustomerTable() {
    const tbody = document.getElementById("customer_table");
    tbody.innerHTML = "";
    customerData.forEach((c, i) => {
      tbody.innerHTML += `
      <tr>
        <td style="padding:8px; text-align: center;">${i + 1}</td>
        <td style="padding:8px;">${c.nama}</td>
        <td style="padding:8px; text-align: center;">${c.alamat}</td>
        <td style="padding:8px; text-align: center;">${c.telp}</td>
        <td style="padding:8px; text-align: center;">${c.email}</td>
        <td style="padding:8px; text-align:center;">
          <button class="btn btn-sm btn-warning" onclick="openCustomerEditForm(${i})">Edit</button>
        </td>
        <td style="padding:8px; text-align:center;">
          <button class="btn btn-sm btn-danger" onclick="deleteCustomer(${i})">Hapus</button>
        </td>
      </tr>
    `;
    });
  }

  function openCustomerAddForm() {
    document.getElementById("customer_modalTitle").innerText = "Tambah Customer";
    document.getElementById("customer_editIndex").value = "";
    document.getElementById("customer_form").reset();
  }

  function openCustomerEditForm(index) {
    const c = customerData[index];
    document.getElementById("customer_modalTitle").innerText = "Edit Customer";
    document.getElementById("customer_editIndex").value = index;
    document.getElementById("customer_nama").value = c.nama;
    document.getElementById("customer_alamat").value = c.alamat;
    document.getElementById("customer_telp").value = c.telp;
    document.getElementById("customer_email").value = c.email;
    new bootstrap.Modal(document.getElementById('customerModal')).show();
  }

  document.getElementById("customer_form").addEventListener("submit", function (e) {
    e.preventDefault();
    const index = document.getElementById("customer_editIndex").value;
    const newData = {
      nama: document.getElementById("customer_nama").value,
      alamat: document.getElementById("customer_alamat").value,
      telp: document.getElementById("customer_telp").value,
      email: document.getElementById("customer_email").value
    };

    if (index === "") {
      customerData.push(newData);
    } else {
      customerData[index] = newData;
    }
    bootstrap.Modal.getInstance(document.getElementById('customerModal')).hide();
    renderCustomerTable();
  })

  function deleteCustomer(index) {
    if (confirm("Apakah anda yakin menghapus data ini?")) {
      customerData.splice(index, 1);
      renderCustomerTable();
    }
  }

  renderCustomerTable();