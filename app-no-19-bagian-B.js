import { toJSON, toObject } from "./bagian-B.js";

const dataObj = { nama: "tsaqif", status: "active" };

const jsonStr = toJSON(dataObj);
console.log("JSON String:", jsonStr);

const backToObj = toObject(jsonStr);
console.log("Object:", backToObj);
