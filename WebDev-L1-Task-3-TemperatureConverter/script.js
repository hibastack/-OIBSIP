function convertTemperature() {

    const input = document.getElementById("temperature").value;
    const unit = document.getElementById("unit").value;
    const error = document.getElementById("error");

    // Reset error message
    error.textContent = "";

    // Check empty or invalid input
    if (input.trim() === "" || !Number.isFinite(Number(input))) {
        error.textContent = "Please enter a valid temperature!";
        resetResults();
        return;
    }

    const value = Number(input);

    let celsius;
    let fahrenheit;
    let kelvin;

    // Convert input into Celsius first
    if (unit === "C") {
        celsius = value;
    } 
    else if (unit === "F") {
        celsius = (value - 32) * 5 / 9;
    } 
    else if (unit === "K") {
        celsius = value - 273.15;
    }

    // Absolute zero validation
    if (celsius < -273.15) {
        error.textContent =
            "Temperature cannot be below absolute zero!";
        resetResults();
        return;
    }

    // Convert Celsius into all units
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display results
    document.getElementById("celsius").textContent =
        celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").textContent =
        fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").textContent =
        kelvin.toFixed(2) + " K";
}

// Reset output values
function resetResults() {
    document.getElementById("celsius").textContent = "-- °C";
    document.getElementById("fahrenheit").textContent = "-- °F";
    document.getElementById("kelvin").textContent = "-- K";
}