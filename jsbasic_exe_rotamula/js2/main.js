function generateFullName() {

    let first = document.getElementById("fname").value.trim();
    let middle = document.getElementById("mname").value.trim();
    let last = document.getElementById("lname").value.trim();

    if (first === "" || middle === "" || last === "") {

        alert("Please fill in all fields.");
        return;

    }

    let fullName = first + " " + middle + " " + last;

    document.getElementById("fullname").innerHTML = fullName;
}

function clearEntries() {

    document.getElementById("fname").value = "";
    document.getElementById("mname").value = "";
    document.getElementById("lname").value = "";
    document.getElementById("fullname").innerHTML = "";

}


