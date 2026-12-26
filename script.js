
function checkPrime() {

    let letter = document.getElementById("letter").value.trim().toUpperCase();

    let result = document.getElementById("result");

    // Validate alphabet
    if (!/^[A-Z]$/.test(letter)) {
        result.style.color = "red";
        result.innerHTML = "Please enter one alphabet (A-Z)";
        return;
    }

    // Convert alphabet into number
    let number = letter.charCodeAt(0) - 64;

    // Check prime number
    let isPrime = true;

    if (number <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i <= Math.sqrt(number); i++) {

            if (number % i === 0) {
                isPrime = false;
                break;
            }
        }
    }

    // Display result
    if (isPrime) {
        result.style.color = "green";

        result.innerHTML =
            letter + " = " + number +
            "<br>It is a Prime Number";
    } else {
        result.style.color = "red";

        result.innerHTML =
            letter + " = " + number +
            "<br>It is Not a Prime Number";
    }
}
