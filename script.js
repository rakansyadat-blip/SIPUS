
let buku = JSON.parse(localStorage.getItem("buku")) || [];

const form = document.getElementById("formBuku");
const daftar = document.getElementById("daftarBuku");

function simpanData() {
    localStorage.setItem("buku", JSON.stringify(buku));
}

function tampilkanBuku(keyword = "") {
    daftar.innerHTML = "";

    const hasil = buku.filter(item =>
        item.judul.toLowerCase().includes(keyword.toLowerCase())
    );

    hasil.forEach((item, index) => {
        daftar.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.judul}</td>
                <td>${item.penulis}</td>
                <td>${item.kategori}</td>
                <td>${item.stok}</td>
                <td>
                    <button class="edit"
                    onclick="editBuku('${item.id}')">
                    Edit</button>

                    <button class="hapus"
                    onclick="hapusBuku('${item.id}')">
                    Hapus</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalBuku").textContent =
        buku.reduce((total, item) => total + item.stok, 0);

    document.getElementById("totalJudul").textContent =
        buku.length;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("editId").value;
    const data = {
        id: id || Date.now().toString(),
        judul: document.getElementById("judul").value,
        penulis: document.getElementById("penulis").value,
        kategori: document.getElementById("kategori").value,
        stok: Number(document.getElementById("stok").value)
    };

    if (id) {
        buku = buku.map(item =>
            item.id === id ? data : item
        );
    } else {
        buku.push(data);
    }

    simpanData();
    tampilkanBuku();
    form.reset();

    document.getElementById("editId").value = "";
    document.getElementById("tombolSimpan").textContent =
        "Tambahkan Buku";
});

function editBuku(id) {
    const item = buku.find(b => b.id === id);

    document.getElementById("editId").value = item.id;
    document.getElementById("judul").value = item.judul;
    document.getElementById("penulis").value = item.penulis;
    document.getElementById("kategori").value = item.kategori;
    document.getElementById("stok").value = item.stok;

    document.getElementById("tombolSimpan").textContent =
        "Simpan Perubahan";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function hapusBuku(id) {
    if (confirm("Yakin ingin menghapus buku ini?")) {
        buku = buku.filter(item => item.id !== id);
        simpanData();
        tampilkanBuku();
    }
}

document.getElementById("cari").addEventListener("input", function() {
    tampilkanBuku(this.value);
});

tampilkanBuku();
