async function analyzeSentiment() {
    const text = document.getElementById('textInput').value;
    const resultDiv = document.getElementById('result');

    if (!text.trim()) {
        resultDiv.textContent = "Please enter some text!";
        resultDiv.style.color = "red";
        return;
    }

    resultDiv.textContent = "Analyzing...";
    resultDiv.style.color = "black";

    try {
        // Send the text to our Flask backend
        const response = await fetch('/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: text })
        });

        const data = await response.json();

        // Display the results with some color coding
        if (response.ok) {
            resultDiv.textContent = `Result: ${data.sentiment}`;
            if (data.sentiment === 'Positive') resultDiv.style.color = "green";
            if (data.sentiment === 'Negative') resultDiv.style.color = "red";
            if (data.sentiment === 'Neutral') resultDiv.style.color = "gray";
        } else {
            resultDiv.textContent = data.error;
            resultDiv.style.color = "red";
        }
    } catch (error) {
        resultDiv.textContent = "An error occurred while analyzing.";
        resultDiv.style.color = "red";
    }
}