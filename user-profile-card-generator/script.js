function generateCard(){

    const name =
        document.getElementById("name").value;

    const role =
        document.getElementById("role").value;

    const location =
        document.getElementById("location").value;

    const image =
        document.getElementById("image").value;

    const bio =
        document.getElementById("bio").value;

    document.getElementById("cardName").innerText =
        name || "Your Name";

    document.getElementById("cardRole").innerText =
        role || "Your Role";

    document.getElementById("cardLocation").innerText =
        "📍 " + (location || "Location");

    document.getElementById("cardBio").innerText =
        bio || "Your bio will appear here";

    document.getElementById("cardImage").src =
        image ||
        "https://via.placeholder.com/150";
}