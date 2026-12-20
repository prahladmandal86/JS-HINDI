 
 function sayMyName() 
   {
       console.log("P");
       console.log("R");
       console.log("A");
       console.log("H");
       console.log("L");
       console.log("A"); 
       console.log("D");
    }

// sayMyName();

// function addTwoNumbers(number1, number2) {
//     console.log(number1 + number2);   
// }
// addTwoNumbers(45, 18);

function addTwoNumbers(number1, number2) 
   {
       // let result = number1 + number2;   
       // return result;
       return number1 + number2;
   }

 const result = addTwoNumbers(45, 18);
 // console.log("Result is:", result);

 function loginUserMessage(userName = "sam") 
    {

        if(!userName) 
            {
                console.log("Please enter a userNamee");
                return;
            } 

          return `${userName} just Logged In`;
   }
 // console.log(loginUserMessage("Prahlad"));
 console.log(loginUserMessage("rekha"));