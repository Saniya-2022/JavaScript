function sample(){
    return 5;
}

function add(a,b,sample)
{
    
    return sample(),a+b;
}
const c=add(45,8,sample);
console.log(c);
//closures:Function bundled with its lexical environment is known as a closure. Whenever function is returned, even if its vanished in execution context but still it remembers the reference it was pointing to. Its not just that function alone it returns but the entire closure 
function add(a,b)
{
return a+b;
}
function multiply(a,b)
{
    return a*b;
}
function calculate(a,b,callback){
   const sum=callback(a,b);
  const product=multiply(a,b);
    return [sum,product];
  
}
const result=calculate(5,6,add);
console.log(result);
function createMultiplier(x)
{
    return function  multiply(y){
        return x * y;
    }
 return multiply;
}
const double = createMultiplier(2);
console.log(double(5)); // 10

const triple = createMultiplier(3);
console.log(triple(5)); // 15