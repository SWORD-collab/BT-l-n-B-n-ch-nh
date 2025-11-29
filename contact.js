// Lấy các phần tử
const form = document.querySelector(".contact-form form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const messageList = document.getElementById("messages");

// Tải tin nhắn từ localStorage khi mở trang
window.onload = () => {
    loadMessages();
};

// Lưu tin nhắn vào localStorage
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

// Hiển thị danh sách tin nhắn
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

// Xử lý sự kiện gửi form
form.addEventListener("submit", function(e) {
    e.preventDefault(); // không reload trang

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
    }

    // Lưu tin nhắn
    saveMessage(name, email, message);

    // Cập nhật danh sách tin nhắn
    loadMessages();

    // Xóa form
    form.reset();

    alert("Gửi tin nhắn thành công!");
});
