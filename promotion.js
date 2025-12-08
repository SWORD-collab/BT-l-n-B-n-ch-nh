const form = document.getElementById('membership-form');
        const card = document.getElementById('membership-card');
        const cardName = document.getElementById('card-name');
        const cardEmail = document.getElementById('card-email');
        const cardPhone = document.getElementById('card-phone');
        const cardBirthday = document.getElementById('card-birthday');
        const cardId = document.getElementById('card-id');

        form.addEventListener('submit', function (e) {
            e.preventDefault(); 

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const birthday = document.getElementById('birthday').value;

            const memberId = 'MEM' + Math.floor(100000 + Math.random() * 900000);

            cardName.textContent = name;
            cardEmail.textContent = email;
            cardPhone.textContent = phone;
            cardBirthday.textContent = birthday;
            cardId.textContent = memberId;
            card.classList.remove('hidden');
            form.reset();

        });
