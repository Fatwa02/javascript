import { index, store, destroy } from "./controller.mjs";

const main = () => {
    // Tambah data
    store({ nama: 'Dwi Fatwa', umur: 20, alamat: 'Bekasi', email: 'dwi@mail.com' });
    store({ nama: 'Makarim', umur: 21, alamat: 'Jakarta', email: 'makarim@mail.com' });

    // Tampilkan data
    index();

    // Hapus data terakhir
    destroy();

    console.log("\n--- Data Setelah Dihapus ---");
    index();
};

main();