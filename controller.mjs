import users from "./data.mjs";

const index = () => {
    console.log("--- Daftar Pengguna ---");
    users.map((user, i) => {
        console.log(`${i + 1}. ${user.nama} - ${user.umur} thn - ${user.alamat}`);
    });
};

const store = (user) => {
    users.push(user);
    console.log(`Berhasil menambah: ${user.nama}`);
};

const destroy = () => {
    const removed = users.pop();
    console.log(`Berhasil menghapus: ${removed.nama}`);
};

export { index, store, destroy };