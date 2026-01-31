// ===== Intro: Variables & Data Types =====
function showIntro() {
    let message = "Welcome to your professional JS demo!"; // String
    const year = 2026; // Number
    var isLearning = true; // Boolean

    alert(message);
    console.log("Message:", message);
    console.log("Year:", year);
    console.log("Learning JS:", isLearning);
}

// ===== Operators Example =====
function calculateSum() {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);

    let sum = num1 + num2; // Using addition operator
    document.getElementById("sumResult").innerText = `Sum: ${sum}`;

    console.log(`Num1: ${num1}, Num2: ${num2}, Sum: ${sum}`);
}

// ===== Prompt & if_else Example =====
function askName() {
    let name = prompt("Enter your name:");
    let greetingText = "";

    if (name) { // if_else
        greetingText = `Hello, ${name}! Welcome to JS World.`;
    } else {
        greetingText = "Hello! You didn't enter a name.";
    }

    document.getElementById("greeting").innerText = greetingText;
    console.log("Greeting:", greetingText);
}
