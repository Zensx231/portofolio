
// =========================================
// 1. TYPING ANIMATION
// =========================================

const typingText = document.getElementById("typingText");

const professions = [
    "Web Developer",
    "Student",
    "Programmer",
    "Technology Enthusiast"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentText = professions[professionIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentText.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentText.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        professionIndex++;

        if (professionIndex >= professions.length) {
            professionIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// =========================================
// 2. DARK MODE / LIGHT MODE
// =========================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    const isLightMode = document.body.classList.contains("light-mode");

    if (isLightMode) {

        themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';

        localStorage.setItem("portfolioTheme", "light");

    } else {

        themeToggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';

        localStorage.setItem("portfolioTheme", "dark");

    }

});


// Memeriksa tema yang tersimpan
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeToggle.innerHTML = '<i class="bi bi-sun-fill"></i>';

}


// =========================================
// 3. PORTFOLIO FILTER
// =========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Memberikan status aktif pada tombol yang dipilih
        this.classList.add("active");

        // Mengambil kategori yang dipilih
        const selectedCategory = this.getAttribute("data-filter");

        // Memeriksa kategori setiap proyek
        projectItems.forEach(function (project) {

            const projectCategory = project.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {

                project.style.display = "";

            } else {

                project.style.display = "none";

            }

        });

    });

});


// =========================================
// 4. CONTACT FORM VALIDATION
// =========================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    // Mencegah halaman melakukan reload otomatis
    event.preventDefault();

    // Mengambil nilai input
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    // Memeriksa apakah semua kolom sudah diisi
    if (!name || !email || !subject || !message) {

        alert("Harap lengkapi semua kolom!");

        return;

    }

    // Memeriksa format email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Masukkan alamat email yang valid!");

        return;

    }

    // Membuat isi email
    const recipient = "emailkamu@gmail.com";

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(
        "Nama: " + name +
        "\nEmail: " + email +
        "\n\nPesan:\n" + message
    );

    // Membuka aplikasi email pengguna
    const mailtoLink =
        "mailto:" + recipient +
        "?subject=" + emailSubject +
        "&body=" + emailBody;

    alert("Form berhasil divalidasi. Aplikasi email akan dibuka untuk mengirim pesan.");

    window.location.href = mailtoLink;

});


// =========================================
// 5. BACK TO TOP BUTTON
// =========================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =========================================
// 6. NAVBAR ACTIVE LINK
// =========================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// =========================================
// 7. CLOSE NAVBAR AFTER CLICK
// =========================================

const navItems = document.querySelectorAll(".navbar-nav .nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        if (window.innerWidth < 992) {

            const bootstrapCollapse =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            bootstrapCollapse.hide();

        }

    });

});


// =========================================
// 8. PROJECT DETAIL
// =========================================

function showProject(event, projectName) {

    // Mencegah link berpindah ke halaman atas
    event.preventDefault();

    alert(
        "Nama Proyek: " + projectName +
        "\n\nInformasi detail proyek ini dapat ditambahkan sesuai kebutuhan."
    );

}


// =========================================
// 9. AUTOMATIC COPYRIGHT YEAR
// =========================================

document.getElementById("year").textContent =
    new Date().getFullYear();
