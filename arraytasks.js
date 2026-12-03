//SECTION 1: Array forEach() Method
//Print Array Elements
let students=["Arun", "Meera", "Rahul", "Anu", "John"];
students.forEach(function(student){
    console.log(student);
});

//Print numbers with index
let arrofnumbers=[10,20,30,40,50];
arrofnumbers.forEach(function(number,index){
    console.log("Index: "+index+" Number: "+number);
})

// Calculate total marks
let marks=[60,70,90,80,65]
let total=0;
marks.forEach(function(mark){
    total=total+mark;
})
console.log("Total Marks: "+total);

//print  even numbers
let evnnumbers=[1,2,3,4,5,6,7,8,9,10];
evnnumbers.forEach(function(number){
    if(number%2==0){
        console.log(number);
    }
});

//Display products
let products=["Laptop", "Mouse", "Keyboard", "Monitor"];
products.forEach(function(product,slno){
    console.log("SL Number: "+slno+" Product: "+product);
});

//SECTION 2: Array map() Method
//Double the numbers
let numbers=[2,4,6,8,10];
let doublednumbers=numbers.map(function(number){
    return number*2;
});
console.log("Doubled Numbers: "+doublednumbers);

//Square the numbers
let squarenumbers=numbers.map(function(number){
    return number*number;
});
console.log("Square Numbers: "+squarenumbers);

//Convert names to uppercase
let names=["arun", "meera", "rahul", "anu", "john"];
let uppercasenames=names.map(function(name){
    return name.toUpperCase();
});
console.log("Uppercase Names: "+uppercasenames);

//Add Tax to Prices
let prices=[100,200,300,400];
let tax=0.1; // 10% tax
let priceswithtax=prices.map(function(price){
    return price + (price * tax);
});
console.log("Prices with Tax: "+priceswithtax);

//Convert Temperatures from Celsius to Fahrenheit
let celsius=[0, 20, 37, 100];
let fahrenheit=celsius.map(function(temp){
    return (temp * 9/5) + 32;
});
console.log("Fahrenheit Temperatures: "+fahrenheit);

//SECTION 3: Array filter() Method
//Filter even numbers
let allnumbers=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];
let evnnumbers2=allnumbers.filter(function(number1){
    return number1%2==0;
});
console.log("Even Numbers: "+evnnumbers2);

//Filter Numbers Greater Than 50
let numbers1=[10,65,30,80,45,90,20];
let greaterthan50=numbers1.filter(function(number2){
    return number2>50;
});
console.log("Numbers Greater Than 50: "+greaterthan50);

//Filter Passing Students
let studentmarks=[35,80,45,90,25,70];
let passingstudents=studentmarks.filter(function(mark){
    return mark>=40;
});
console.log("Passing Students: "+passingstudents);

//Filter Long Names
let studentnames=["Arun", "Meera", "Rahul", "Anu", "John", "Eptism"];
let longnames=studentnames.filter(function(name){
    return name.length>5;
});
console.log("Long Names: "+longnames);
