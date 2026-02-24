// LEVEL 1 – DATE TASKS


// Task 1 – Digital Clock

// Create a real-time digital clock.

// Requirements:
// - Show current time in format: HH : MM : SS AM/PM
// - Update every second using setInterval()
// - Stop the clock after 10 seconds using clearInterval()

let time =  new Date();
console.log(time);                          // Mon Feb 23 2026 15:41:51 GMT+0530 (India Standard Time)

// Show current time in format: HH : MM : SS AM/PM

let currentTime = time.toLocaleTimeString();
console.log(currentTime);                   // 3:41:51 PM


// Update every second using setInterval()

let interval = setInterval(()=>{

    let timeVal = new Date();
    console.log(timeVal.toLocaleTimeString());
    
    
},1000);


// Stop the clock after 10 seconds using clearInterval()

setTimeout(()=>{

    clearInterval(interval);
    console.log("Time Stopped after 10 Seec");              // Time will stop after 10 sec.
    
},10000);



// Task 2 – Age Calculator


// Ask user to enter Birth Year, Birth Month, Birth Date.
// Calculate current age in years, months, and days.
// Bonus Output Example: You are 21 years, 4 months and 12 days old.let year = prompt("Enter Your Birth Year:");

  
// Ask user to enter Birth Year, Birth Month, Birth Date.

let year = prompt("Please Enter Your Birth Year:");
//console.log(year);

let month = prompt("Please Enter Your Birth Month:");
//console.log(month);

let date = prompt("Please Enter Your Birth Date:");
console.log(date);


// Calculate current age in years, months, and days.

console.log(`${year}-${month}-${date}`);

let currentDate =  new Date();
//console.log(currentDate);

let year1 = currentDate.getFullYear();
//console.log(year1);

let month1 = currentDate.getMonth();
//console.log(month1);

let date1 = currentDate.getDate();
console.log(date1);

let currentDate1 = console.log(`${year1}-${month1}-${date1}`);

let year2 = (year1 - year);
let month2 = (month1-month);
let date2 = (date1-date);

 if (date2 < 0) {
    month2--;
    date2 = date2 + 30; 
  }

  if (month2 < 0) { 
    year2--;
    month2 = month2 + 12;
  }

console.log("You are " + year2 + " years, " + month2 + " months and " + date2 + " days old.");






// LEVEL 2 – ASYNCHRONOUS TASKS


// Task 3 – Execution Order

// Explain output of:
// console.log("Start");
// setTimeout(() => { console.log("Middle"); }, 0);
// console.log("End");
// Explain why 'Middle' comes last and what is Event Loop.


function one(){

    console.log("Start");
};

function two(){

    console.log("Middle");
    
};

function three(){

    console.log("End");
    
};

one();
setTimeout(two,0);
three();


// Here we have defined 3 functions named as "one", "two" and "three".

// JavaScript executes in line by line order.
//  after the functions are return we have to call the function to be execute. here "one()" is function that is called.

// call stack will be invoking the function after calling the function "one()". "Call stack will only render for synchronous functions only"
// call stack memory will be occupied by one() function and it will search for the function one.
// If the searching element is same as function name then the statement inside the function will be executed.
// In call stack we have two parts 
// i) part
// ii) Value
//  so here in this console.log("Start") part is console and value is "Start". so it will print "Start".
// ater finishing printing the call stack.. memory inside of it will be automatically cleared.

// once call stack memory is free.. it means it will check for next line code.
// so the next line code is asynchronous function.. so call stack will not be be executed here.
// So now the asynchronous function will be pushed to webApi.
// after pushing the function to webAPi, call stack memory is free.. so it will again check for next line of the code.
// Here next line of code is "three()". It is a synchrounous function. So it will pushed to call stack and go through it and prints the output "Ends".

// In WebApi paralley the asynchrounous function will be executed.

// Firstly the webApi divide function and time.
// functions are stored in callback queue.
// time is stored in event loop.
// So the "three()" is pushed into callbackqueue and time "0" is pushed into event loop.


// In the event loop, the time stamp which we had provided in the function, it will be wait till that time and execute the callback queue.
// after the callback queue is invoked it will again go to the call stack and execute the inside of the function.
// It will print the "Middle".
// after printing call stack will be cleared automatically.



// Task 4 – Countdown Timer

// Create countdown from 10 to 0 using setInterval().
// Stop at 0 and show 'Time Up!'.

let countdown = 10;
console.log("Countdown Starting: Let's Go");

 let count = setInterval(()=>{

     console.log("Countdown :",countdown);
    countdown --;
    
},1000)

setTimeout(()=>{

    clearInterval(count);
    console.log("Time Up!");
    
},11000);



// LEVEL 3 – PROMISE TASKS

// Task 5 – Custom Promise

// Create function checkResult(marks).
// If marks >= 35 ® resolve('Pass')
// If marks < 35 ® reject('Fail')
// Use .then(), .catch(), .finally()



function results(marks) {
    return new Promise((resolve, reject) => {
        if (marks >= 35) 
            {
            resolve("Pass");
            } 
        else
            {
            reject("Fail");
            }
    });
}


results()
    .then(result => console.log(result))   // Pass
    .catch(error => console.log(error));   // (won't run)
    // .finally(()=> console.log("Exam Absent"));




// Task 6 – Promise Chain

// Create step1(), step2(), step3() returning Promises.

// Execute sequentially and display:
// Step 1 Completed
// Step 2 Completed
// Step 3 Completed
// All Steps Done


function step1() {
  return Promise.resolve("Step 1 Completed");
}

function step2() {
  return Promise.resolve("Step 2 Completed");
}

function step3() {
  return Promise.resolve("Step 3 Completed");
}

step1().then(result =>{
    console.log(result);
    return step2();
});

step2().then(result =>{
    console.log(result);
    return step3();   

});

step3().then(result =>{
    console.log(result);
    console.log("All Steps are Done");
    
    
});

// LEVEL 4 – FETCH API TASKS


// Use API: https://fakestoreapi.com/products


// Task 7 – Product Title List
// - Print product titles
// - Print total product count
// - Print first product price

Api = "https://fakestoreapi.com/products";
fetch(Api)
.then(jsData => jsData.json())
.then(data =>{

    console.log(data);
       
    data.forEach((c,i,t)=>{

    console.log("Product Titles:",c.title);

})

// Printing Total product Count.
console.log("Total Product length:" ,data.length);
  
// Printing First Product Price.
console.log("First product Price:",data[0].price);
});


// Task 8 – Filter Expensive Products


// - Show products above n500
// - Print Title and Price only
// - Use filter() and map()

Api = "https://fakestoreapi.com/products";
fetch(Api)
.then(jsData => jsData.json())
.then(data =>{

    console.log(data);
    let highPrice = data.filter((c,i,t)=>{

        return c.price>500;
    })
    console.log(highPrice);

    data.map((c,i,t)=>{

        console.log("Title:",c.title,"Price:",c.price);
        
    });
    
       
    
})


// Task 9 – Error Handling

// Change API URL to wrong one and display:
// Failed to load products. Please try again.

Api = "https://fakestoreapi.com/wrong";
fetch(Api)
.then(jsData => jsData.json())
.then(data =>{

    console.log(data);
})

.catch(()=>{
        console.log("Failed to Load Products. Please try again");
})
