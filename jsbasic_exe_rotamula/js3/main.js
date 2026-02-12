let numbers = [];

function insertNumber() {

    let value = document.getElementById("num").value;

    if (value === "") {

        alert("Please enter a number.");
        return;
        
    }

    let num = parseFloat(value);
    numbers.push(num);

    displayNumbers();
    calculate();

    document.getElementById("num").value = "";

}

function displayNumbers() {

    document.getElementById("numbers").innerHTML = numbers.join("<br>");

}

function calculate() {

    if (numbers.length === 0) {

        return;

    }

    let sum = 0;
    let highest = numbers[0];
    let lowest = numbers[0];

    for (let i = 0; i < numbers.length; i++) {

        sum += numbers[i];

        if (numbers[i] > highest) {

            highest = numbers[i];

        } if (numbers[i] < lowest) {

            lowest = numbers[i];
        }

    }

    let sumSpan = document.getElementById("sum");
    let highSpan = document.getElementById("highest");
    let lowSpan = document.getElementById("lowest");

    sumSpan.innerHTML = sum;
    highSpan.innerHTML = highest;
    lowSpan.innerHTML = lowest;

    if (numbers.length === 1) {

        sumSpan.style.color = "green";
        highSpan.style.color = "green";
        lowSpan.style.color = "green";

    } else {

        sumSpan.style.color = "blue";
        highSpan.style.color = "green";
        lowSpan.style.color = "red";

    }
}

function deleteAll() {
    numbers = [];

    document.getElementById("numbers").innerHTML = "";
    document.getElementById("sum").innerHTML = "";
    document.getElementById("highest").innerHTML = "";
    document.getElementById("lowest").innerHTML = "";

}
