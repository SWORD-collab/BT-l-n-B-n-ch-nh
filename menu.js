document.addEventListener("DOMContentLoaded", () => {

    let cart = [];
    const cartTable = document.querySelector("#cart-table tbody");
    const totalPriceEl = document.getElementById("total-price");

    /* ================== THÊM MÓN VÀO GIỎ ================== */
    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            const price = Number(btn.dataset.price);

            const exist = cart.find(i => i.name === name);
            if (exist) {
                exist.qty++;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            animateButton(btn);
            renderCart();
        });
    });

    /* ================== ANIMATION KHI BẤM + CHỌN ================== */
    function animateButton(btn) {
        btn.style.transform = "scale(0.9)";
        setTimeout(() => btn.style.transform = "scale(1)", 150);
    }

    /* ================== HIỂN THỊ GIỎ HÀNG ================== */
    function renderCart() {
        cartTable.innerHTML = "";
        let total = 0;

        cart.forEach((item, i) => {
            const tr = document.createElement("tr");
            const subtotal = item.price * item.qty;
            total += subtotal;

            tr.innerHTML = `
                <td>${item.name}</td>

                <td>
                    <button class="qty-btn" data-index="${i}" data-action="minus">−</button>
                    <span class="qty">${item.qty}</span>
                    <button class="qty-btn" data-index="${i}" data-action="plus">+</button>
                </td>

                <td>${item.price.toLocaleString()}đ</td>
                <td>${subtotal.toLocaleString()}đ</td>

                <td><button class="remove-btn" data-index="${i}">X</button></td>
            `;

            cartTable.appendChild(tr);
        });

        totalPriceEl.textContent = `Tổng: ${total.toLocaleString()}đ`;

        attachCartEvents();
    }

    /* ================== SỰ KIỆN + / - / XÓA ================== */
    function attachCartEvents() {
        document.querySelectorAll(".qty-btn").forEach(btn => {
            btn.onclick = () => {
                const index = btn.dataset.index;
                const action = btn.dataset.action;

                if (action === "plus") cart[index].qty++;
                else {
                    cart[index].qty--;
                    if (cart[index].qty <= 0) cart.splice(index, 1);
                }
                renderCart();
            };
        });

        document.querySelectorAll(".remove-btn").forEach(btn => {
            btn.onclick = () => {
                cart.splice(btn.dataset.index, 1);
                renderCart();
            };
        });
    }

    /* ================== XUẤT HÓA ĐƠN ================== */
    document.getElementById("checkout-btn").addEventListener("click", () => {

        if (cart.length === 0) {
            alert("Giỏ hàng trống!");
            return;
        }

        let html = `<p><strong>Ngày:</strong> ${new Date().toLocaleString()}</p><hr><ul style="padding-left:15px">`;

        let total = 0;
        cart.forEach(item => {
            const subt = item.qty * item.price;
            total += subt;

            html += `
            <li>
                ${item.name} × ${item.qty}
                — <strong>${subt.toLocaleString()}đ</strong>
            </li>`;
        });

        html += `</ul><hr>
        <h3 style="text-align:right">Tổng: ${total.toLocaleString()}đ</h3>`;

        document.getElementById("invoice-details").innerHTML = html;

        document.getElementById("invoice-modal").classList.add("active");
    });

    /* ================== ĐÓNG POPUP ================== */
    document.getElementById("close-invoice").addEventListener("click", () => {
        document.getElementById("invoice-modal").classList.remove("active");
    });

});
/* ================== NÚT THANH TOÁN ================== */
document.getElementById("pay-btn").addEventListener("click", () => {
    alert("Thanh toán thành công! Cảm ơn bạn đã ghé Coffee & Chill ❤️");

    cart = [];
    renderCart();

    // Đóng popup hóa đơn
    document.getElementById("invoice-modal").classList.remove("active");

    // (Tuỳ chọn) Cuộn về đầu trang cho khách mới order
    window.scrollTo({ top: 0, behavior: "smooth" });
});

