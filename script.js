function checkMagic() {
    const input = document.getElementById("magicInput").value.trim();
    const msg = document.getElementById("msg");

    const magicWord = "love"; // 👉 ganti bebas

    if (input.toLowerCase() === magicWord.toLowerCase()) {
        msg.style.color = "green";
        msg.textContent = "Correct! ❤️";

        setTimeout(() => {
            window.location.href = "surprise.html"; 
        }, 800);

    } else {
        msg.style.color = "red";
        msg.textContent = "Wrong magic word 😢";
    }
}
