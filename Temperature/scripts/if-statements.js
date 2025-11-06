console.log("if-statements");


//





let results = 50;

if(results > 40){
    console.log("You passed the exam")
}

let results2 = 50;

if(results == results2){
    console.log("Your Values are the same");
}

// = assign a value

// case 1: 5 == 5 
// case 2: 5 == "5" -> compare values
// case 3: 5 === "5" -> false because === compare value and datatype

//if-else statement
//Syntax
// if (condition){
// code to be executed if the condition is true
//}else{
// code to be executed if the condition is false
//}

results = 20;

if(results > 40){
    console.log("You passed the exam")
}else{
    console.log("You did NOT pass the exam")
}

let waterTemp = 105;

if(waterTemp >= 100){
    console.log("The water is boiling")
}else{
    console.log("The water is NOT boiling")
}

// else-is statement
//Syntax
// if (condition1){
// code to be executed if the condition is true
//}else if(condition2){
// code to be executed if the condition is false
//}else{
// code to be executed if the condition is false
//}

function ageCalculator(){
    let age = prompt("Enter your age");

    if(age < 13){
        console.log("You are a child");
    }else if(age < 21){
        console.log("You are a teenager");
    }else if(age < 64){
        console.log("You are a adult");
    }else{
        console.log("You are a senior");
    }
}

// challenge 1
// Scenario:
// You're designing a tiny system for self-driving bikes.
// Instructions:
// Ask for the traffic light color  (use a prompt)
// ("green", "yellow", or "red") and tell the 
// bike what to do (Go!, Slow down, stop)

function Color(){
    let color = prompt("Traffic light color");

    if(color == "Green"){
        console.log("Go!");
    }else if(color == "Yellow"){
        console.log("Slow down");
    }else{
        console.log("Stop");
    }
}

let userType = "Editor";

if(userType === "Admin"){
    console.log("You have access to all the system");
    document.write("Welcome Admin");
}else if(userType === "Editor"){
    console.log("You have access but limited actions");
    document.write("Welcome Editor");
}else{
    document.write("Error 404");
    console.log("You do not have access to the system");
    
}

//switch-case
let paymentMethod = "wise";

switch(paymentMethod){
    case "cash":
        console.log("You paid with cash")
        break;
}



function weatherOutfit(){
    console.log("weather outfit!");
    let tmp; 
    const DIV = document.getElementById("results");

    tmp = prompt("Enter the temperature")

    if(tmp < 15){
        DIV.innerHTML="Jacket";
    }else if(tmp < 25){
        DIV.innerHTML="Sweater";
    }else{
        DIV.innerHTML="T-shirt";
    }
}

