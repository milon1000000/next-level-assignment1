
const filterEvenNumbers=(numbers:number[]):number[]=>{
 return numbers.filter((num)=>num%2===0)
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));



const reverseString=(revers:string):string=>{
    return revers.split('').reverse().join('');
}

console.log(reverseString("typescript"))



type StringOrNumber=string | number
const checkType=(input:StringOrNumber)=>{
if(typeof input==="number"){
    return "Number"
}else if(typeof input==="string"){
    return "String"
}else{
    return "wrong input"
}
}
console.log(checkType("Hello"));
console.log(checkType(42));






const getProperty=<T, K extends keyof T>(obj:T, key:K): T[K]=>{
    return obj[key];
}

const user={id:1,name:"John Doe",age:21};
console.log(getProperty(user,"name")) ;




interface Book{
title:string,
author:string,
publishedYear:number


}

const toggleReadStatus=(book:Book)=>{
    return {...book,isRead:true}
}

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
console.log(toggleReadStatus(myBook))




class Person{
    name:string;
    age:number;

    constructor(name:string,age:number){
        this.name=name;
        this.age=age
    }
}

class Student extends Person{
    grade:string;
    constructor(name:string,age:number,grade:string){
        super(name,age)
        this.grade=grade;
    }
    getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
    }


const student=new Student("Alice",20,"A");
console.log(student.getDetails())



const getIntersection=(array1:number[],array2:number[]):number[]=>{
    return array1.filter((num)=>array2.includes(num));
}
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]))