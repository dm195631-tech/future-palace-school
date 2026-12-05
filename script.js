
// MOBILE NAVIGATION

const menuButton = document.querySelector('.menu-toggle');

const nav = document.querySelector('.nav');


menuButton.addEventListener('click', () => {

    const isOpen = nav.classList.toggle('open');

    menuButton.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll('.nav a').forEach(link => {

    link.addEventListener('click', () => {

        nav.classList.remove('open');

        menuButton.setAttribute(
            'aria-expanded',
            'false'
        );

    });

});


// CURRENT YEAR

document.getElementById('year').textContent =
    new Date().getFullYear();


// WHATSAPP ENQUIRY FORM

document.getElementById('enquiryForm')
.addEventListener('submit', function(event) {

    event.preventDefault();


    const parentName =
        document.getElementById('parentName').value.trim();

    const phone =
        document.getElementById('phone').value.trim();

    const classChoice =
        document.getElementById('classChoice').value;

    const message =
        document.getElementById('message').value.trim();


    // PHONE VALIDATION

    if (!/^[0-9]{10}$/.test(phone)) {

        alert('Please enter a valid 10-digit phone number.');

        return;

    }


    // WHATSAPP MESSAGE

    const text = `Hello Future Palace International Play School,

I would like to enquire about admission.

Parent Name: ${parentName}

Phone Number: ${phone}

Class: ${classChoice}

Message: ${message}`;


    // WHATSAPP NUMBER

    const whatsappNumber = '917209633107';


    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;


    // OPEN WHATSAPP

    window.open(
        whatsappURL,
        '_blank',
        'noopener'
    );

});