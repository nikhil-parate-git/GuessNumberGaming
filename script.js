let guessnumEL = document.getElementById("guessnum");
let resultEL = document.getElementById("result");
let randomnum = Math.ceil(Math.random() * 100);
console.log(randomnum);
let counter = 0;

function reset() {
    randomnum = Math.ceil(Math.random() * 100); // new number
    console.log(randomnum);
    resultEL.textContent = "";                   // clear result
    guessnumEL.value = "";                        // clear input
    counter = 0;                                  // reset counter
    resultEL.style.color = "";                    // reset styles
    resultEL.style.backgroundColor = "";
    resultEL.style.border = "";
}

function guess() {
    let userval = parseInt(guessnumEL.value);
    
    if (guessnumEL.value === "" || isNaN(userval)) {
        resultEL.textContent = "Please enter a valid input";
        resultEL.style.color = "red";
        resultEL.style.backgroundColor = "yellow";
        resultEL.style.border = "1px ridge white";
        return;
    }

    counter++;

    if (userval > randomnum) {
        resultEL.textContent = "It's too high";
        resultEL.style.color = "red";
        resultEL.style.backgroundColor = "yellow";
        resultEL.style.border = "1px ridge white";
    } else if (userval < randomnum) {
        resultEL.textContent = "It's too low";
        resultEL.style.color = "red";
        resultEL.style.backgroundColor = "yellow";
        resultEL.style.border = "1px ridge white";
    } else {
        resultEL.textContent = `Congratulations! You guessed the right number in ${counter} attempts`;
        resultEL.style.color = "green";
        resultEL.style.backgroundColor = "yellow";
        resultEL.style.border = "1px ridge white";
    }

    guessnumEL.value = "";
}
