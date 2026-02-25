async function fetchStatus() {
    const phone = document.getElementById('cust-phone').value;
    const resultDiv = document.getElementById('status-results');
    
    if(!phone) return alert("Please enter a phone number");

    resultDiv.innerHTML = "<p>Searching records...</p>";

    // Replace with your Google Apps Script Web App URL
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxHEErHuhDKLfmnYEIivGh5ckpRsgMcbvMAlRgXd0stGe9BZlulQowOFjwL-hbNc4dgWA/exec";

    try {
        const response = await fetch(`${SCRIPT_URL}?phone=${phone}`);
        const data = await response.json();

        if (data.status === "success") {
            let html = `<h3>Order History for ${phone}</h3><div class="grid">`;
           data.records.forEach(record => {
    // Logic to choose color based on status
    let statusColor = "orange"; // Default
    if(record.status.toLowerCase() === "completed") statusColor = "green";
    if(record.status.toLowerCase() === "ready") statusColor = "blue";

    html += `
        <div class="card" style="border-left: 10px solid ${statusColor}; text-align: left;">
            <p><strong>Service:</strong> ${record.service}</p>
            <p><strong>Status:</strong> <span style="color: ${statusColor}; font-weight: bold;">${record.status}</span></p>
            <p><strong>Date:</strong> ${record.date}</p>
        </div>`;
});
            html += `</div>`;
            resultDiv.innerHTML = html;
        } else {
            resultDiv.innerHTML = "<p>No records found for this number.</p>";
        }
    } catch (error) {
        resultDiv.innerHTML = "<p>Error connecting to server. Please try again later.</p>";
    }
}