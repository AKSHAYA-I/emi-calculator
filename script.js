function calculateEMI() {
    let P = document.getElementById("principal").value;
    let rate = document.getElementById("rate").value;
    let N = document.getElementById("tenure").value;

    if (P === "" || rate === "" || N === "") {
        document.getElementById("result").innerHTML = "Please fill all fields";
        return;
    }

    let R = rate / (12 * 100);

    let EMI = (P * R * Math.pow(1 + R, N)) /
              (Math.pow(1 + R, N) - 1);

    document.getElementById("result").innerHTML =
        "Monthly EMI: ₹" + EMI.toFixed(2);
}
