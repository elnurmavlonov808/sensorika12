// // Kurs bo'yicha filtr funksiyasi
// document.addEventListener('DOMContentLoaded', function () {
//     // Barcha kurs tugmalarini olish
//     const kursButtons = document.querySelectorAll('.kurs-btn');
//     const cardContainer = document.getElementById('cardContainer');
//     const showAllBtn = document.getElementById('showAllBtn');

//     // Har bir kurs tugmasi uchun hodisa qo'shish
//     kursButtons.forEach(button => {
//         button.addEventListener('click', function () {
//             const kursName = this.getAttribute('data-kurs');
//             filterCardsByCourse(kursName);
//         });
//     });

//     // Barcha kartalarni ko'rsatish tugmasi
//     if (showAllBtn) {
//         showAllBtn.addEventListener('click', function () {
//             showAllCards();
//         });
//     }

//     // URL parametrlarini tekshirish
//     const urlParams = new URLSearchParams(window.location.search);
//     const kursFromUrl = urlParams.get('kurs');
//     if (kursFromUrl) {
//         filterCardsByCourse(kursFromUrl);
//     }
// });

// // Kurs bo'yicha kartalarni filtrlash funksiyasi
// function filterCardsByCourse(kursName) {
//     const allCards = document.querySelectorAll('.card');

//     allCards.forEach(card => {
//         if (card.getAttribute('data-kurs') === kursName) {
//             card.style.display = 'block';
//         } else {
//             card.style.display = 'none';
//         }
//     });

//     // Sarlavhani yangilash
//     updateTitle(kursName);
// }

// // Barcha kartalarni ko'rsatish funksiyasi
// function showAllCards() {
//     const allCards = document.querySelectorAll('.card');

//     allCards.forEach(card => {
//         card.style.display = 'block';
//     });

//     // Sarlavhani asl holatiga qaytarish
//     updateTitle('Top O\'quvchilar');
// }

// // Sarlavhani yangilash funksiyasi
// function updateTitle(title) {
//     const titleElement = document.querySelector('.pupil_list h1');
//     if (titleElement) {
//         titleElement.textContent = title;
//     }
// }
