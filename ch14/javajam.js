function displayInfo() {
    let info = document.getElementById("userInfo").value;

    document.getElementById("output").textContent =
        "Price of a cup: " + info;
}