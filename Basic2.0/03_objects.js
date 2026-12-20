// singleton 
// Object.create


const mySym = Symbol("key1");

// object literals
const JsUser = {
    name: "Prahlad",
    "full-name": "Prahlad Mandal",
    mySym: "mykey1",
    age: 18,
    location: "Bihar",
    email: "prahladmandal324@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}
// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["full-name"]);
// console.log(typeof JsUser.mySym);

JsUser.email = "rekhapagluu@gmail.com";
// Object.freeze(JsUser);
JsUser.email = "okaysen709@gmail.com"
// console.log(JsUser);

JsUser.greetingTwo = function()
{
    console.log(`Hello Js user, $ {this.name}`);
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

    
