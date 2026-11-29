// arrays => arrays is the collection of multiple items.
// const myArr = [0, 1, 2, 3, 4,5];
// const  myArr2 = new myArr2(1,2,3,4,5);
 const myHeros = ["Rekha", "Prahlad"];

// console.log(myHeros[1]);

// Array methods 

//(1).push() => add new element
// myHeros.push("Painkiller");
// myHeros.push("SweetPoison");

//(2).pop() => last elemet ko remove krdeta h.
// myHeros.pop();

//(3) .unshift(aage se element add krna)
// myHeros.unshift("padosi");
// myHeros.shift();


// console.log(myHeros.includes("padosi"));
// console.log(myHeros.indexOf("padosi"));

// const newArr = myHeros.join();

// console.log(myHeros);
// console.log(typeof newArr);


//slice, splice

console.log("A", myHeros);

const myn1 = myHeros.slice(0,2);

console.log(myn1);

console.log("B", myHeros);
const myn2 = myHeros.splice(0, 2);
console.log(myn2);