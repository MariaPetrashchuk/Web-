interface Sensor {
    id: string;
    name: string;
    district: string;
    noiseLevel: number;
    status: "active" | "inactive";
}

const API_URL =
    "https://6b2062ba8adfc6ddf4fb5956.mockapi.io/1235fdgff/sensors";

// Відображення сенсорів

function renderSensors(sensors: Sensor[]): void {

    const container =
        document.querySelector<HTMLDivElement>("#sensors");

    if (!container) {
        return;
    }

    container.replaceChildren();

    sensors.forEach((sensor) => {

        const card = document.createElement("div");

        card.className = `sensor-card ${sensor.status}`;

        const title = document.createElement("h3");
        title.textContent = sensor.name;

        const district = document.createElement("p");
        district.textContent = `Район: ${sensor.district}`;

        const level = document.createElement("p");
        level.className = "noise-level";
        level.textContent = `${sensor.noiseLevel} дБ`;

        const status = document.createElement("p");
        status.className = "status";
        status.textContent = `Статус: ${sensor.status}`;

        card.append(title, district, level, status);

        container.appendChild(card);
    });
}

// Завантаження даних з API

async function loadSensors(): Promise<void> {

    const message =
        document.querySelector<HTMLParagraphElement>("#message");

    try {

        const response = await fetch(API_URL);

        console.log("HTTP статус:", response.status);

        if (!response.ok) {
            throw new Error("Не вдалося завантажити сенсори");
        }

        const sensors: Sensor[] = await response.json();

        console.log("Отримані сенсори:", sensors);

        renderSensors(sensors);

        if (message) {
            message.textContent =
                `Успішно завантажено сенсорів: ${sensors.length}`;

            message.style.color = "green";
        }

    } catch (error) {

        console.error("Помилка:", error);

        if (message) {
            message.textContent =
                "Не вдалося завантажити дані";

            message.style.color = "red";
        }
    }
}

loadSensors();