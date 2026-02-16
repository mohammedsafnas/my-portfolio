function toggleWhatsApp() {
    const popup = document.getElementById("whatsappPopup");

    if (popup.style.display === "block") {
        popup.style.display = "none";
    } else {
        popup.style.display = "block";
    }
}
