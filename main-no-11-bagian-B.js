import { tambah, kurang } from "./math-no-11-bagian-B.js";

console.log("5 + 3 =", tambah(5, 3));  
console.log("5 - 3 =", kurang(5, 3));   

function test() {
  let a = 10, b = 4;
  console.log(`${a} + ${b} =`, tambah(a, b));
  console.log(`${a} - ${b} =`, kurang(a, b));
}

test();
