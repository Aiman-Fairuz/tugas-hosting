let barangList = [];

const form = document.getElementById('formBarang');
const namaInput = document.getElementById('nama');
const hargaInput = document.getElementById('harga');
const stokInput = document.getElementById('stok');
const editIndexInput = document.getElementById('editIndex');
const tabelBarang = document.getElementById('tabelBarang');

function renderTable() {
  tabelBarang.innerHTML = '';
  barangList.forEach((barang, idx) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${idx + 1}</td>
      <td>${barang.nama}</td>
      <td>${barang.harga}</td>
      <td>${barang.stok}</td>
      <td>
        <button onclick="editBarang(${idx})">Edit</button>
        <button class="hapus" onclick="hapusBarang(${idx})">Hapus</button>
      </td>
    `;
    tabelBarang.appendChild(row);
  });
}

form.onsubmit = function(e) {
  e.preventDefault();
  const nama = namaInput.value.trim();
  const harga = parseInt(hargaInput.value);
  const stok = parseInt(stokInput.value);
  const editIdx = editIndexInput.value;

  if (!nama || isNaN(harga) || isNaN(stok)) {
    alert('Semua data harus diisi dengan benar!');
    return;
  }

  if (editIdx === '') {
    barangList.push({ nama, harga, stok });
  } else {
    barangList[editIdx] = { nama, harga, stok };
    editIndexInput.value = '';
    form.querySelector('button[type="submit"]').textContent = 'Simpan';
  }
  form.reset();
  renderTable();
};

window.editBarang = function(idx) {
  const barang = barangList[idx];
  namaInput.value = barang.nama;
  hargaInput.value = barang.harga;
  stokInput.value = barang.stok;
  editIndexInput.value = idx;
  form.querySelector('button[type="submit"]').textContent = 'Update';
};

window.hapusBarang = function(idx) {
  if (confirm('Yakin ingin menghapus barang ini?')) {
    barangList.splice(idx, 1);
    renderTable();
    form.reset();
    editIndexInput.value = '';
    form.querySelector('button[type="submit"]').textContent = 'Simpan';
  }
};

renderTable();
