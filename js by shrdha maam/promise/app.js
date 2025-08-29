//---------------------
//this is the normal function
/*
const datas = [
   { name: "ajay", profression: "software enginer" },
   { name: "anuj", profression: "software enginer" }

]

function getdata() {
   setTimeout(() => {
       let output = '';
       datas.forEach((data, index) => {
           output += `<li>${data.name} </li>`
       })
       document.body.innerHTML = output
   }, 1000)

}

function createdata(newdata) {
   setTimeout(() => {
       datas.push(newdata)
   }, 2000)
}
getdata()
createdata({ name: "vivek", profression: "software enginer" })
*/
//--------
//end

// callback funtion -------------

/*
const datas = [
    { name: "ajay", profression: "software enginer" },
    { name: "anuj", profression: "software enginer" }

]

function getdata() {
    setTimeout(() => {
        let output = '';
        datas.forEach((data, index) => {
            output += `<li>${data.name} </li>`
        })
        document.body.innerHTML = output
    }, 1000)

}

function createdata(newdata, callback) {
    setTimeout(() => {
        datas.push(newdata)
        callback()
    }, 2000)
}

createdata({ name: "vivek", profression: "software enginer" }, getdata)

//------end
*/


//----promise start here 

/*
const datas = [
    { name: "ajay", profression: "software enginer" },
    { name: "anuj", profression: "software enginer" }

]

function getdata() {
    setTimeout(() => {
        let output = '';
        datas.forEach((data, index) => {
            output += `<li>${data.name} </li>`
        })
        document.body.innerHTML = output
    }, 1000)

}

function createdata(newdata) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            datas.push(newdata)
            let error = false;
            if (!error) {
                resolve();
            }   
            else {
                reject("something went wronge")
            }
        }, 2000)
    })

}

createdata({ name: "vivek", profression: "software enginer" }).then(getdata).catch(err => { console.log("kuch error hai") })


*/
//async await
//---------


const datas = [
    { name: "ajay", profression: "software enginer" },
    { name: "anuj", profression: "software enginer" }

]

function getdata() {
    setTimeout(() => {
        let output = '';
        datas.forEach((data, index) => {
            output += `<li>${data.name} </li>`
        })
        document.body.innerHTML = output
    }, 1000)

}

function createdata(newdata) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            datas.push(newdata)
            let error = false;
            if (!error) {
                resolve();
            }
            else {
                reject("something went wronge")
            }
        }, 2000)
    })

}
/*
createdata({ name: "vivek", profression: "software enginer" })
.then(getdata).catch(err => { console.log("kuch error hai") })

*/

async function start() {
    await createdata({ name: "vivek", profression: "software enginer" })
    getdata()
}

start()

