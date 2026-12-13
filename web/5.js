//settimeout-->asynchronous function for the timeout function execution and it will execute after the specified time interval
/*function hello()
{
    console.log("sample hello");

}
setTimeout(hello, 3000); //it will execute after 3 seconds
function sample()
{
    setTimeout((a,b)=>console.log(a*b),1000,2,3);//it will execute after 1 second and it will take the parameters as well syntax setTimeout(function, delay, param1, param2, ...)
    console.log("sample function");
    
}
sample();
setTimeout(()=>console.log("sample arrow function"),2000); //it will execute after 2 seconds

*/
//callback hell-->it is a situation where we have multiple nested callbacks which makes the code hard to read and maintain
/*function validateUser(callback) {
    setTimeout(() => {
        console.log("User validated");
        callback();
    }, 1000);
}

function verifyPassword(callback) {
    setTimeout(() => {
        console.log("Password verified");
        callback();
    }, 1000);
}

function authenticate(callback) {
    setTimeout(() => {
        console.log("User authenticated");
        callback();
    }, 1000);
}

function generateToken(callback) {
    setTimeout(() => {
        console.log("Token generated");
        callback();
    }, 1000);
}
validateUser(() => {
    verifyPassword(() => {
        authenticate(() => { 
            generateToken(() => {
                console.log("welcome to the application");
            });
        });
    });
});*/
//hard to read and maintain code due to multiple nested callbacks pyramid structure so we can use promises to avoid callback hell and make the code more readable and maintainable
//promise ahs teh pending,resolve,reject states and it is used to handle asynchronous operations in a more elegant way
/*function getData(dataId,getNextData)
{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
           
            if(getNextData)
            {
                resolve(getNextData);
            }
            else
            {
                reject("error in getting data");
            }
        },1000);
    });
}
let promise1=getData(1);//getData(1,2)
promise1.then((data)=>{
    console.log("data received",data);  
}).catch((error)=>{
    console.log("error",error);
});
//promise chaining-->it is a way to chain multiple promises together so that the output of one promise can be used as the input of the next promise/*function validateUser(callback) {
  function validateUser() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("User validated");
        resolve();
        // callback();

    }, 1000);
}
    )
}
function verifyPassword() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Password verified");
       // resolve();
       
    }, 3000);
})
}

function authenticate() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("User authenticated");
        resolve();
       // callback();
    }, 1000);
})
}

function generateToken() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Token generated");
        resolve();
        // callback();
    }, 1000);
})
}
let promise2=validateUser();
promise2.then(()=>{
   return  verifyPassword();
}).then(()=>{
    return authenticate();
}).then(()=>{
    return generateToken();
}).then(()=>{
    console.log("welcome to the application");
}).catch((error)=>{
    console.log("error",error);
} );*/
//async/await-->it is a way to write asynchronous code in a synchronous manner and it is used to handle promises in a more elegant way
  function validateUser() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("User validated");
        resolve();
        // callback();

    }, 1000);
}
    )
}
function verifyPassword() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Password verified");
       resolve();
       
    }, 3000);
})
}

function authenticate() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("User authenticated");
        resolve();
       // callback();
    }, 1000);
})
}

function generateToken() {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        console.log("Token generated");
        resolve();
        // callback();
    }, 1000);
})
}
async function login(){
    await validateUser();
    await verifyPassword();
    await authenticate();
    await generateToken();
    console.log("welcome to the application");
}
login();
//here we nedd store in the function and then call the function to execute the code in the function and we can use async/await to handle promises in a more elegant way
(async function (){
    await validateUser();
    await verifyPassword();
    await authenticate();
    await generateToken();
    console.log("welcome to the application");
})();//iife-->immediately invoked function expression