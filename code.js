const agendaData = [
    {
        dia: "Lunes",
        actividades: [
            { nombre: "Natación", horario: "13:00 - 14:00", plazas: 3 },
            { nombre: "Waterpolo", horario: "16:00 - 17:00", plazas: 3 }
        ]
    },
    {
        dia: "Martes",
        actividades: [
            { nombre: "Pádel", horario: "13:00 - 14:00", plazas: 3 },
            { nombre: "Waterpolo", horario: "16:00 - 17:00", plazas: 3 }
        ]
    },
    {
        dia: "Miércoles",
        actividades: [
            { nombre: "Fútbol", horario: "13:00 - 14:00", plazas: 3 },
            { nombre: "Balonmano", horario: "16:00 - 17:00", plazas: 3 }
        ]
    },
    {
        dia: "Jueves",
        actividades: [
            { nombre: "Fútbol", horario: "13:00 - 14:00", plazas: 3 },
            { nombre: "Balonmano", horario: "16:00 - 17:00", plazas: 3 }
        ]
    },
    {
        dia: "Viernes",
        actividades: [
            { nombre: "Natación", horario: "13:00 - 14:00", plazas: 3 },
            { nombre: "Waterpolo", horario: "16:00 - 17:00", plazas: 3 }
        ]
    }
];

let currentFilter = "Todos";

function initApp() {
    renderFilters();
    renderAgenda();
    initCategorias();
}

function renderFilters() {
    const filters = document.getElementById("filters");
    const dias = ["Todos", ...agendaData.map((item) => item.dia)];

    filters.innerHTML = dias
        .map(
            (dia) =>
                `<button type="button" class="filter-chip ${dia === currentFilter ? "active" : ""}" data-day="${dia}">${dia}</button>`
        )
        .join("");

    filters.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
            currentFilter = chip.dataset.day;
            renderFilters();
            renderAgenda();
        });
    });
}

function renderAgenda() {
    const agenda = document.getElementById("agenda");
    const cardTemplate = document.getElementById("cardTemplate");
    const activityTemplate = document.getElementById("activityTemplate");

    agenda.innerHTML = "";

    const diasFiltrados = currentFilter === "Todos"
        ? agendaData
        : agendaData.filter((item) => item.dia === currentFilter);

    diasFiltrados.forEach((day) => {
        const cardNode = cardTemplate.content.cloneNode(true);
        cardNode.querySelector(".day-name").textContent = day.dia;

        const activityList = cardNode.querySelector(".activity-list");

        day.actividades.forEach((actividad) => {
            const activityNode = activityTemplate.content.cloneNode(true);
            activityNode.querySelector(".activity-item__time").textContent = actividad.horario;
            activityNode.querySelector(".activity-item__name").textContent = actividad.nombre;
            activityNode.querySelector(".activity-item__spots").textContent = `Plazas disponibles: ${actividad.plazas}`;

            const reserveBtn = activityNode.querySelector(".reserve-btn");
            reserveBtn.disabled = actividad.plazas === 0;
            reserveBtn.textContent = actividad.plazas === 0 ? "Completo" : "Reservar";
            reserveBtn.addEventListener("click", () => reservar(actividad, day.dia, renderAgenda));

            activityList.appendChild(activityNode);
        });

        agenda.appendChild(cardNode);
    });
}

function initCategorias() {
    const categorias = ["Actividades Acuáticas", "Deportes de equipo", "Clases intensivas", "Entrenamiento funcional"];
    const container = document.querySelector(".actividadesContainer");
    const toggleBtn = document.getElementById("toggleActividades");

    container.innerHTML = categorias.map((categoria) => `<span class="tag">${categoria}</span>`).join("");

    toggleBtn.addEventListener("click", () => {
        container.classList.toggle("visible");
    });
}

initApp();
