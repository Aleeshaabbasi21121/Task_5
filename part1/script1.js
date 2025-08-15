 function convertToMonths() {
        let age = document.getElementById("age").value;

        if (age === "" || age < 0) {
            document.getElementById("result").innerHTML = "⚠ Please enter a valid age.";
            return;
        }

        // 1 year = 12 months
        let months = age * 12;

        document.getElementById("result").innerHTML = 
            `${age} year(s) is equal to <b>${months}</b> months.`;
    }