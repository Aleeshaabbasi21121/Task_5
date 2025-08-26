function calculateBMI() {
    let weight = parseFloat(document.getElementById("weight").value);
    let height = parseFloat(document.getElementById("height").value);
    let resultBox = document.getElementById("result");

    // Reset style
    resultBox.className = "";

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        resultBox.innerHTML = "⚠ Please enter valid weight and height.";
        return;
    }

    let bmi = weight / (height * height);
    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
        resultBox.classList.add("underweight");
    } 
    else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
        resultBox.classList.add("normal");
    } 
    else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
        resultBox.classList.add("overweight");
    } 
    else {
        category = "Obesity";
        resultBox.classList.add("obesity");
    }

    resultBox.innerHTML = `Your BMI is <b>${bmi.toFixed(2)}</b> (${category}).`;
}
