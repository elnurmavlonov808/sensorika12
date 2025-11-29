// script.js
document.addEventListener('DOMContentLoaded', function() {
    // O'quvchilar ma'lumotlari
    const Students = [
        {
            id: 1,
            fio: "Sevinova Jasmina",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/1.Jasmina.jpg",
            tugilganYili: "2007",
            diplomRaqami: "21552010-SJN",
            diplomSana: "22.10.2023",
            oquvKursi: "Kompyuter savodkonligi",
            
        },
        {
            id: 2,
            fio: "Muhiddinova Laylo",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/2.Laylo.jpg",
            tugilganYili: "2005",
            diplomRaqami: "21552011-ML",
            diplomSana: "15.11.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 3,
            fio: "Karimov Shohjaxon",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/3.Shohjaxon.jpg",
            tugilganYili: "2004",
            diplomRaqami: "21552012-KS",
            diplomSana: "20.11.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 4,
            fio: "Toshova Navruzoy",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/4.Navruzoy.jpg",
            tugilganYili: "2006",
            diplomRaqami: "21552013-TN",
            diplomSana: "25.11.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 5,
            fio: "Murodov Amirbek",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/5.Amirbek.jpg",
            tugilganYili: "2003",
            diplomRaqami: "21552014-MA",
            diplomSana: "30.11.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 6,
            fio: "Soyibov Sardorbek",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/6.Sardorbek.jpg",
            tugilganYili: "2004",
            diplomRaqami: "21552015-SS",
            diplomSana: "05.12.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 7,
            fio: "Axmedov Sarvar",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/7.Sarvar.jpg",
            tugilganYili: "2002",
            diplomRaqami: "21552016-AS",
            diplomSana: "10.12.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 8,
            fio: "Po'latov Ulug'bek",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/8.Ulug'bek.jpg",
            tugilganYili: "2001",
            diplomRaqami: "21552017-PU",
            diplomSana: "15.12.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 9,
            fio: "Malikov Xondamir",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/9.Hondamir.jpg",
            tugilganYili: "2003",
            diplomRaqami: "21552018-MX",
            diplomSana: "20.12.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 10,
            fio: "Xolmurodov Farxod",
            kurs: "3DsMax",
            rasm: "./foto/10.Farhod.jpg",
            tugilganYili: "2000",
            diplomRaqami: "21552019-XF",
            diplomSana: "25.12.2023",
            oquvKursi: "3DsMax",
        },
        {
            id: 11,
            fio: "Xudoyorov Nigora",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/11.Nigora.jpg",
            tugilganYili: "2005",
            diplomRaqami: "21552020-XN",
            diplomSana: "30.12.2023",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 12,
            fio: "Sanakulova Zarina",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/12.Zarina.jpg",
            tugilganYili: "2006",
            diplomRaqami: "21552021-SZ",
            diplomSana: "05.01.2024",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 13,
            fio: "Ahmadov Jonibek",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/13.JONIBEK.jpg",
            tugilganYili: "2004",
            diplomRaqami: "21552022-AJ",
            diplomSana: "10.01.2024",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 14,
            fio: "Eshonov Saidazim",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/14.SAIDAZIM.jpg",
            tugilganYili: "2003",
            diplomRaqami: "21552023-ES",
            diplomSana: "15.01.2024",
            oquvKursi: "Kompyuter savodxonligi",
        },
        {
            id: 15,
            fio: "Okmirzayev Ozod",
            kurs: "Kompyuter savodxonligi",
            rasm: "./foto/15.OZOD.jpg",
            tugilganYili: "2002",
            diplomRaqami: "21552024-OO",
            diplomSana: "20.01.2024",
            oquvKursi: "Kompyuter savodxonligi",
        }
    ];

    // "gomework" tugmalarini ulanadi
    const homeworkButtons = document.querySelectorAll('.card_star button');
    homeworkButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.card');
            const studentName = card.querySelector('h2').textContent;
            
            // Student nomi bo'yicha ID ni topish
            const student = Students.find(s => s.fio === studentName);
            if (student) {
                // indexx.html sahifasiga o'tish
                window.location.href = `indexx.html?id=${student.id}`;
            } else {
                alert('O\'quvchi topilmadi!');
            }
        });
    });

    // "To'liq ro'yxat" va "Barcha o'quvchilar" tugmalari uchun funksiya
    // const fullListButtons = document.querySelectorAll('.pupil_list button');
    
    // fullListButtons.forEach(button => {
    //     button.addEventListener('click', function() {
    //         alert('Barcha o\'quvchilar ro\'yxati ochiladi...');
    //         // Bu yerda modal oyna yoki yangi sahifaga o'tish logikasi qo'shishingiz mumkin
    //     });
    // });
    
    // // Footer "Svermut" tugmasi uchun funksiya
    // const collapseButton = document.querySelector('.footer_body button');
    // if (collapseButton) {
    //     collapseButton.addEventListener('click', function() {
    //         const footerText = document.querySelector('.footer_body p');
    //         if (footerText) {
    //             if (footerText.style.display === 'none') {
    //                 footerText.style.display = 'block';
    //                 this.textContent = 'Svermut...';
    //             } else {
    //                 footerText.style.display = 'none';
    //                 this.textContent = 'Ko\'proq...';
    //             }
    //         }
    //     });
    // }
    
    // Kartochkalarga hover effekt qo'shish
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Navbar search funksionalligi
    const searchInput = document.querySelector('.nav_search input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchTerm = this.value.trim();
                if (searchTerm) {
                    alert(`"${searchTerm}" so'zi bo'yicha qidiruv amalga oshiriladi...`);
                    // Bu yerda haqiqiy qidiruv logikasi qo'shishingiz mumkin
                }
            }
        });
    }
    
    // // Offcanvas menyu tugmalari uchun funksiya
    // const menuButtons = document.querySelectorAll('.offcanvas-body button');
    // menuButtons.forEach(button => {
    //     button.addEventListener('click', function() {
    //         const buttonText = this.textContent;
    //         alert(`${buttonText} bo'limi ochiladi...`);
    //         // Bu yerda sahifalar o'rtasida navigatsiya logikasi qo'shishingiz mumkin
    //     });
    // });
});


// oquvchilar kursini zossa chiqadi


 