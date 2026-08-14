/* =========================
   MENU MOBILE
========================= */

const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
    nav.classList.toggle("active");
});


/* Fecha o menu ao clicar em um link */

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });

});


/* =========================
   FILTRO DE MONITORIAS
========================= */

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

let currentFilter = "todos";


filters.forEach(filter => {

    filter.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        filter.classList.add("active");

        currentFilter = filter.dataset.filter;

        filterCards();

    });

});


/* =========================
   PESQUISA
========================= */

searchInput.addEventListener("input", () => {
    filterCards();
});


function filterCards() {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    let visibleCards = 0;

    cards.forEach(card => {

        const category = card.dataset.category;

        const cardText = card
            .innerText
            .toLowerCase();

        const matchesFilter =
            currentFilter === "todos" ||
            category === currentFilter;

        const matchesSearch =
            cardText.includes(searchText);

        if (matchesFilter && matchesSearch) {

            card.classList.remove("hidden");
            visibleCards++;

        } else {

            card.classList.add("hidden");

        }

    });


    if (visibleCards === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


/* =========================
   MODAL DE DETALHES
========================= */

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalMonitor = document.getElementById("modalMonitor");
const modalSchedule = document.getElementById("modalSchedule");

const closeModalButton =
    document.getElementById("closeModal");


function showDetails(subject, monitor, schedule) {

    modalTitle.textContent = subject;
    modalMonitor.textContent = monitor;
    modalSchedule.textContent = schedule;

    modal.classList.add("show");

}


function closeModal() {

    modal.classList.remove("show");

}


closeModalButton.addEventListener("click", closeModal);


/* Fecha clicando fora do modal */

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeModal();
    }

});


/* Fecha com a tecla ESC */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeModal();
    }

});


/* =========================
   MATERIAIS
========================= */

function materialAlert(material) {

    alert(
        `A seção "${material}" está sendo preparada. Em breve os materiais estarão disponíveis!`
    );

}


/* =========================
   FORMULÁRIO
========================= */

const contactForm =
    document.getElementById("contactForm");


contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name =
        document.getElementById("name").value;

    alert(
        `Obrigado, ${name}! Sua mensagem foi registrada.`
    );

    contactForm.reset();

});


/* =========================
   ANIMAÇÃO AO ENTRAR NA TELA
========================= */

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.1
        }
    );


document
    .querySelectorAll(".card, .material-card, .stat")
    .forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(20px)";
        element.style.transition =
            "opacity 0.5s ease, transform 0.5s ease";

        observer.observe(element);

    });
