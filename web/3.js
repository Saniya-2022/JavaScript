const sample={
    name:"rani",
    place:"hyderabad",
    age:25
};
console.log(sample.name);
console.log(sample.age);
console.log(sample["age"]);
const item = {
    name: "Laptop",
    category: "Electronics",
    status: "lost",
    location: "Library"
};
const {name,category}=item;//destructuring
console.log(name);
console.log(category);

const upadatedIntem={
    ...item,
    status:"found"
};
console.log(upadatedIntem);

const categories = [
    "Electronics",
    "Accessories",
    "Daily Use",
    "Books"
];
const[frist]=categories;
console.log(frist);
const [,...second]=categories;

console.log(second);