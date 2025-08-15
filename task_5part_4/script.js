function capitalizeName() {
        let name = document.getElementById("nameInput").value.trim();

        if (name === "") {
            document.getElementById("resultBox").innerText = "Please enter a name.";
            return;
        }

        // Capitalize first letter, keep rest lowercase
        let formattedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

        document.getElementById("resultBox").innerText = `Formatted Name: ${formattedName}`;
    }
