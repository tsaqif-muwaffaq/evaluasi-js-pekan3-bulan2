// 1
// callback dan promise

// callback: fungsi yang dipanggil di dalam fungsi lain, yang biasayany membuat berantakan (pyramid of doom)

// promise: lebih rapi, kalo untuk mengurutkan bisa pakai .then()

// 2
// karena bentuk nya kayak kode normal

async function getUser() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    let data = await res.json();
    console.log("nama:", data.name);
  } catch (err) {
    console.log("error:", err);
  }
}

getUser();

// 3
// fungsi nya untuk menagkap error 

async function getData() {
  try {
    let res = await fetch("https://salah-url-api.com/data");
    let data = await res.json();
    console.log("data:", data);
  } catch (err) {
    console.log("error: proses gagal");
  }
}

getData();

// 4
// json.stringify untuk mengubah objek dengan string
// json parse untuk ubah string json

let santri = { nama: "tsaqif", umur: 19 };

let jsonString = JSON.stringify(santri);
console.log("hasil stringify:", jsonString);

const objBaru = JSON.parse(jsonString);
console.log("hasil parse:", objBaru);
console.log("akses nama:", objBaru.nama); 

// 5
// agar kode jdi rapi dan mudah di ubah atau akases


