const students = [
    { name: "A", marks: 85 },
    { name: "B", marks: 45 },
    { name: "C", marks: 92 },
    { name: "D", marks: 78 }
];
const marks=students.map(student=>student.marks);
console.log(marks);
const maximum = marks.reduce(
    (max, num) => num > max ? num : max,
    -Infinity
);
console.log(maximum);
const student=students.find(student=>student.marks===maximum);
console.log(student.name);