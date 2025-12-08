const form = document.querySelector(".contact-form form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const messageList = document.getElementById("messages");

window.onload = () => {
    loadMessages();
};

function saveMessage(name, email, message) {
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    
    messages.push({
        name,
        email,
        message,
        time: new Date().toLocaleString()
    });

    localStorage.setItem("messages", JSON.stringify(messages));
}

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem("messages")) || [];
    messageList.innerHTML = "";

    messages.forEach((msg) => {
        const li = document.createElement("li");
        li.classList.add("message-item");
        li.innerHTML = `
            <strong>${msg.name}</strong> (${msg.email}) <br>
            <em>${msg.time}</em>
            <p>${msg.message}</p>
        `;
        messageList.appendChild(li);
    });
}

form.addEventListener("submit", function(e) {
    e.preventDefault(); 

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    saveMessage(name, email, message);

    loadMessages();

    form.reset();

    alert("Gửi tin nhắn thành công!");
});

