// **Data Produk**
// List data produk awal minimal 5 [cite: 5, 12, 13]
produkList = [
    { id: 1, nama: "Laptop", harga: 12000000 },
    { id: 2, nama: "Smartphone", harga: 5000000 },
    { id: 3, nama: "Headphones", harga: 1500000 },
    { id: 4, nama: "Monitor", harga: 2500000 },
    { id: 5, nama: "Keyboard Mechanical", harga: 800000 }
];

// **Menambahkan Produk dengan Spread Operator** 
// Kita membuat array baru dengan menggabungkan data lama dan data baru [cite: 21]
function tambahProduk(id, nama, harga) {
    const produkBaru = { id, nama, harga };
    produkList = [...produkList, produkBaru]; 
    console.log(`--- Produk "${nama}" Berhasil Ditambahkan ---`);
}

// **Menghapus Produk dengan Rest Parameter (via Filter)** 
// Menggunakan filter untuk menyisakan produk yang ID-nya tidak sesuai dengan yang dihapus [cite: 23]
function hapusProduk(idTerpilih) {
    produkList = produkList.filter(({ id }) => id !== idTerpilih);
    console.log(`--- Produk dengan ID ${idTerpilih} Berhasil Dihapus ---`);
}

// **Menampilkan Produk dengan Destructuring** [cite: 25, 26]
// Membongkar properti objek langsung di dalam parameter atau loop [cite: 26]
function tampilkanProduk() {
    console.log("\nDAFTAR PRODUK SAAT INI:");
    produkList.forEach(({ id, nama, harga }) => {
        console.log(`ID: ${id} | Nama: ${nama} | Harga: Rp${harga.toLocaleString('id-ID')}`);
    });
    console.log("----------------------------\n");
}

// --- Eksekusi Kode --- [cite: 27, 28, 29, 30, 31, 32]

// 1. Menampilkan data awal
tampilkanProduk();

// 2. Menambah produk baru
tambahProduk(6, "Tablet", 7000000);
tampilkanProduk();

// 3. Menghapus produk dengan ID 2 (Smartphone)
hapusProduk(2);
tampilkanProduk();
