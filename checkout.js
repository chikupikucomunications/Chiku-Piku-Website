function checkoutToWhatsApp() {
    const phoneNumber = "919263361905"; // Replace with your actual WhatsApp number
    if(cart.length === 0) return alert("Cart is empty!");

    let message = "Hello Chiku Piku Communications! I want to order:\n\n";
    let total = 0;
    
    cart.forEach(item => {
        message += `- ${item.name}: ₹${item.price}\n`;
        total += item.price;
    });

    message += `\nTotal Amount: ₹${total.toFixed(2)}`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}