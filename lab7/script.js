const API_URL =
    "https://6b2062ba8adfc6ddf4fb5956.mockapi.io/1235fdgff/sensors";
const container = document.querySelector("#sensors-list");
const message = document.querySelector("#message");

// Завантаження даних з API

async function loadSensors() {

    try {

        const response = await fetch(API_URL);

        console.log("HTTP статус:", response.status);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const sensors = await response.json();

        console.log("Отримані сенсори:", sensors);

        renderSensors(sensors);

        message.textContent =
            `Успішно завантажено сенсорів: ${sensors.length}`;

        message.style.color = "green";

    } catch (error) {

        console.error(
            "Не вдалося завантажити сенсори:",
            error
        );

        message.textContent =
            "Не вдалося завантажити дані.";

        message.style.color = "red";
    }
}

// Відображення сенсорів

function renderSensors(sensors) {

    container.replaceChildren();

    sensors.forEach(sensor => {

        const card = document.createElement("article");

        card.classList.add("sensor-card");

        if (sensor.status === "active") {
            card.classList.add("active");
        } else {
            card.classList.add("inactive");
        }

        const title = document.createElement("h3");
        title.textContent = sensor.name;

        const district = document.createElement("p");
        district.textContent = `Район: ${sensor.district}`;

        const level = document.createElement("p");
        level.classList.add("noise-level");
        level.textContent = `${sensor.noiseLevel} дБ`;

        const status = document.createElement("p");
        status.classList.add("status");
        status.textContent = `Статус: ${sensor.status}`;

        card.append(title, district, level, status);

        container.append(card);
    });
}

// Автоматичне завантаження після відкриття сторінки

loadSensors();