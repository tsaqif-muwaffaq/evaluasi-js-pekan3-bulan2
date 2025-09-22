// LEVEL GAMPANG

// 1
const barang = [{ nama: "buku", harga: 10000 }]; 
console.log(JSON.stringify(barang));

// 2
function hitungLuas(panjang, lebar, callback) {
  let hasil = panjang * lebar;
  callback(hasil);
}

hitungLuas(5, 4, function(luas) {
  console.log("Luas:", luas);
});

// 3
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => console.log(data));

// 4
let json = '{"nama":"Andi","umur":20}';
let obj = JSON.parse(json);
console.log(obj.nama, obj.umur);

// 5
function sayHello(callback) {
  setTimeout(() => {
    callback("hello!");
  }, 2000);
}

sayHello(pesan => console.log(pesan));

// 6
//    function ubahJudul() {
//       const judul = document.getElementById("judul");
      
//       judul.innerText = "blajar DOM selection";
//     }

//     ubahJudul();

// 7
let ambilData = new Promise(resolve => {
  setTimeout(() => resolve("data berhasil diambil"), 3000);
});

ambilData.then(res => console.log(res));

// 8
Promise.resolve("login")
  .then(pesan => {
    console.log(pesan);
    return "ambil data";
  })
  .then(pesan => {
    console.log(pesan);
    return "tampilkan dashboard";
  })
  .then(pesan => console.log(pesan));

// 9
// document.querySelectorAll("p").forEach(p => {
//   p.style.color = "blue";
// });

// 10
function bagi(a, b) {
  try {
    if (b === 0) throw "tidak bisa membagi dengan nol";
    console.log(a / b);
  } catch (err) {
    console.log("error:", err);
  }
}

bagi(10, 0);

// LEVEL MEDIUM

// 11
// jawaban di html dan js terpisah

// 12
async function ambilUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const data = await res.json();
  console.log(data);
}

ambilUser(1);

// 13
const angka = [1, 2, 3, 4, 5];
const kuadrat = angka.map(nomor => nomor * nomor);
console.log(kuadrat);

// 14
async function getProgram() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("error:", err);
  }
}

getProgram();

// 15
let jsonStr = '{"nama":"tsaqif","status":"inactive"}';
let object = JSON.parse(jsonStr);
object.status = "active";
console.log(JSON.stringify(object));

// 16
function getProduk(stok) {
  return new Promise((resolve, reject) => {
    if (stok > 0) resolve("stok tersedia");
    else reject("stok habis");
  });
}

getProduk(2).then(console.log).catch(console.log)

// 17
// let banner = document.getElementById("banner");
//     banner.src = "banner.jpg";     
//     banner.style.width = "300px";

// 18
function step(pesan) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log(pesan);
      resolve();
    }, 1000);
  });
}

step("connect database")
  .then(() => step("ambil data produk"))
  .then(() => step("tampilkan data"));

// LEVEL SULIT

// 19
export function toJSON(object) {
  return JSON.stringify(object);
}

export function toObject(json) {
  return JSON.parse(json);
}

// 20
function login() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("login user");
      resolve();
    }, 1000);
  });
}

function getData() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("ambil data");
      resolve();
    }, 1000);
  });
}

function tampilkanData() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("tampilkan data");
      resolve();
    }, 1000);
  });
}

function simpanLog() {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("simpan log");
      resolve();
    }, 1000);
  });
}

login()
  .then(getData)
  .then(tampilkanData)
  .then(simpanLog)
  .then(() => console.log("selesai"));

// 21
async function getComments() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments");
    const data = await res.json();

    const gmailComments = data.filter(c => c.email.includes("@gmail.com"));

    console.log("jumlah komentar dengan email gmail:", gmailComments.length);
    console.log(gmailComments);
  } catch (err) {
    console.log("error:", err);
  }
}

getComments();

// 22
async function prosesData(data) {
  try {
    if (!data) throw "data tidak boleh kosong";
    console.log("proses:", data);
  } catch (err) {
    console.log("error:", err);
  }
}

prosesData("");  
prosesData("abc"); 

// 23
// const cards = document.querySelectorAll(".card");

//   cards.forEach((card, index) => {
    
//     card.textContent = `card ke-${index + 1}`;

//     card.style.backgroundColor = "lightblue";

//     const borders = ["2px solid red", "2px dashed green", "2px dotted blue"];
//     card.style.border = borders[index % borders.length];

//     card.style.padding = "10px";
//     card.style.margin = "5px";
//   });

// LEVEL EXTRA SULIT

// 24
// di file hmtl

// 25
async function countCompletedTodos() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = await res.json();

    const completedCount = data.filter(todo => todo.completed).length;

    console.log("jumlah todo yang sudah selesai:", completedCount);
  } catch (err) {
    console.log("error:", err);
  }
}

countCompletedTodos();

