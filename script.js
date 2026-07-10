// Stubborn Password Validator

// let isContinue = true

// do {
//     let firstPassword = prompt("Please enter your password :")
//     if (firstPassword === null) {
//         alert("Process cancelled !")
//         isContinue = false
//     } else if(firstPassword.trim() === ""){
//         alert("Spaces are not allowed !")
//     } else if(firstPassword.length < 8){
//         alert("Please enter a password with at least 8 characters !")
//     } else if(firstPassword.length > 32){
//         alert("You have exceeded the character limit for your password ! Please enter a password between 8 and 32 characters !")
//     } else {
//         do {
//             let repeatPassword = prompt("Please enter your password again :")
//             if (repeatPassword === null) {
//                 alert("You cancelled the process...")
//                 isContinue = false
//             } else if(repeatPassword.trim() === ""){
//                 alert("Spaces are not allowed ! Please re-enter the password you just entered !")
//             } else {
//                 if (firstPassword === repeatPassword) {
//                     alert("Your password is correct and valid. Successfully registered to the system...")
//                     isContinue = false
//                 } else {
//                     alert("Passwords do not match ! Please enter the password you just entered correctly !")
//                 }
//             }
//         } while (isContinue);
//     }
// } while (isContinue);


// Digital Survey and Validation System

// Questions :

// Question: "Did you easily access the products or information you needed?"

// Question: "Would you recommend us to your friends or family around you?"

let shouldSurveyContinue = true

do {
    let survey = prompt("Should the survey start ? Type Y or N")
    if (survey === null) {
        alert("Process cancelled !")
        shouldSurveyContinue = false
    } else if (survey.trim() === "") {
        alert("Spaces are not allowed !")
    } else if(!isNaN(survey)){
        alert("Numeric values are not allowed !")
    } else if(survey === "N"){
        alert("Logging out of the system... Thank you for your interest, goodbye!")
        shouldSurveyContinue = false
    } else if(survey === "Y") {
        for(let question = 1; question <= 3; question++){
            let answer;
            do {
                if (question === 1) {
                    answer = prompt("Question 1: Did you find our service sufficient in general?")
                } else if(question === 2){
                    answer = prompt("Question 2: Did you easily access the products?")
                } else if(question === 3){
                    answer = prompt("Question 3: Would you recommend us?")
                } 

                if (answer === null) {
                    alert("Process cancelled")
                    question = 4
                    break
                } else if(answer.trim() === ""){
                    alert("Spaces are not allowed !")
                } else if(!isNaN(answer)){
                    alert("Numeric values are not allowed !")
                } else if(answer === "Y" || answer === "N"){
                    if (question !== 3) {
                        alert(`Your answer : ${answer} . Moving to the next question.`)
                    } else{
                        alert(`Your answer : ${answer} . Thank you for participating in the survey.`)
                    }
                } else {
                    alert("Please enter your answer as Y or N!");
                }
                
            } while (answer !== "Y" && answer !== "N");
        }
    } else {
        alert("Please type either a capital Y (Yes) or a capital N (No) !")
    }
} while (shouldSurveyContinue);