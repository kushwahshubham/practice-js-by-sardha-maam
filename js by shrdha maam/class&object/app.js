// const student = {
//     name: "shubham",
//     marks: 91.41,
//     // object ke ander hum kuch method ko bhi  define kr skte hai
//     printmark: function () {
//         console.log("marks", marks)
//     }

// }
// ------------------------------------------------------------------------------


// class toyotacar{
//     start(){
//         console.log("start")

//     }

//     stop(){
//         console.log("stop")
//     }
// }


// let fortuner = new toyotacar();

// ----------------------------------------------------------------------
let DATA ="secret Information"

class user {
    constructor(name, email) {
        this.name = name;
        this.email = email;

    }

    // method hogi called view data 

    viewData() {
        console.log("My Data =", DATA)
    }
}

let student1 = new user("shubham","shubham@917.com");
let student2 = new user("abc","abc@gmail.com") 