// Dates

let myDate = new Date()
// console.log(myDate) //2026-12-03T12:46:48.210Z
// console.log(myDate.toString()); //Thu Dec 03 2026 18:16:48 GMT+0530 (India Standard Time)
// console.log(myDate.toDateString()); //Thu Dec 03 2026
// console.log(myDate.toLocaleString()); //3/12/2026, 6:17:57 pm
// console.log(typeof myDate); //object

let myCreatedDate = new Date(2023, 0, 23)
// let myCreatedDate = new Date(2023, 0, 23, 5, 3)
// let myCreatedDate = new Date("2023-01-14")
// let myCreatedDate = new Date("01-14-2023")
// console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()

// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
// console.log(newDate);
// console.log(newDate.getMonth() + 1);
// console.log(newDate.getDay());

// `${newDate.getDay()} and the time `

console.log(newDate.toLocaleString('default', {
    weekday: "long",
    era: "narrow",
    year: "numeric",
    month: "long",
    day: "numeric",
    minute: "2-digit",
    hour: "2-digit"
}));

