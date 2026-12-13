//api used for fetching data from the server and sending data to the server
//use the fetch API to make HTTP requests it return promises that resolve to the response of the request
//let promises = fetch('https://jsonplaceholder.typicode.com/posts')
const url="https://catfact.ninja/facts";
let get=document.getElementById("factscat");
let promise=fetch(url,{
    method:"GET"
});
let btn=document.getElementById("btn");
const getfct=async()=>{
   let reponse=await promise;
let data=await reponse.json();//await is used to wait for the promise to resolve and it can only be used inside an async function and json() is used to convert the response to json format into a javascript object
let facts=data.data.map(facts=>facts.fact);
let fact=data.data.filter(fats=>fats.fact.length<50).map(fac=>fac.fact);
console.log(facts);
console.log(fact);

console.log(data.data[0].fact);
get.innerText=data.data[0].fact+"\n";

get.style.color="red";
get.innerText+=fact.join("\n");
get.style.color="blue";


}
btn.addEventListener("click",getfct);
/* function getfct(){
promise.then((res)=>{
    return res.json();
}).then((data)=>{  
    get.innerText=data.data[0].fact;
    get.style.color="red";
    console.log(data.data[0].fact);
})}*/
