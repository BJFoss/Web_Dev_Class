
function displayInfo() {
    let info = document.getElementById("userInfo").value;

    document.getElementById("output").textContent =
        "Price of a cup: " + info;
}

function validateForm() {
    const phoneNumber = document.forms[0].myPhone.value;
    const regex = /^\d{3}-\d{3}-\d{4}$/;
    if (regex.test(phoneNumber)) {
        return true;
    } else {
        alert("Invalid phone number: include a dash after the area code and a dash after the first 3 digits of the phone number.");
        return false;
    }
}
