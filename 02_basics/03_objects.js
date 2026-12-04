// singleton
// Object.create

// object literals

const mySym = Symbol("key1")


const JsUser = {
    name: "Auritro",
    "full name": "Auritro Dey Kirty",
    [mySym]: "mykey1", //Syntax to add symbol to object as key
    age: 18,
    location: "Jaipur",
    email: "auritro@google.com",
    isLoggedIn: false,
    lastLoginDays: ["Monday", "Saturday"]
}

// console.log(JsUser.email)
// console.log(JsUser["email"]) -> key might be something like "full name", this can't be accessed using 'dot' operator, hence Square Brackets
// console.log(JsUser["full name"])
// console.log(JsUser[mySym])

JsUser.email = "auritrochatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "auritro@microsoft.com"
// console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello JS user");
}
JsUser.greetingTwo = function(){
    console.log(`Hello JS user, ${this.name}`);
}

console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());