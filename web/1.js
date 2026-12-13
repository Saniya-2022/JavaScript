const items = [
  { name: "Laptop", category: "Electronics", status: "lost" },
  { name: "Bottle", category: "Daily Use", status: "found" },
  { name: "Phone", category: "Electronics", status: "found" },
  { name: "Bag", category: "Accessories", status: "lost" }
];
const name=items.map(item=>item.name);
console.log(name);
const lostItems=items.filter(item=>item.status==="lost");
console.log(lostItems);
const item=items.find(item=>item.name==="Phone");
console.log(item);
const names=items.filter(item=>item.status==="found").map(item=>item.name);
console.log(names);
//array of objects
console.log(items[1].category);
const category=items.filter(item=>item.category==="Electronics").filter(item=>item.status==="found").map(item=>item.name);
console.log(category);
const nuums=items.map(item=>item.name.length);
console.log(nuums);
const niums=[1,2,3,4,5];
const values=niums.map(num=>num*2);
console.log(values);
const value=values.filter(num=>num%3==0);
console.log(value);
const res=values.find(num=>num>5);
console.log(res);
const s=items.filter(item=>item.category==="Electronics").filter(item=>item.status==="found").map(item=>item.name);
console.log(s);
const find=items.find(item=>item.name==="Bag");
console.log(find);
const result=values.reduce((max,num)=>num<max?num:max);
console.log(result);
