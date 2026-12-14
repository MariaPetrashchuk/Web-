import { NoiseSensor } from "./models/NoiseSensor.js";
import { NoiseMeasurement } from "./models/NoiseMeasurement.js";
import { MobileNoiseSensor } from "./models/MobileNoiseSensor.js";
import { MonitoringSystem } from "./services/MonitoringSystem.js";

const sensorsData = [
    {
        id: "NS-01",
        district: "Галицький",
        location: "просп. Свободи",
        noiseLevel: 58
    },
    {
        id: "NS-02",
        district: "Франківський",
        location: "вул. Наукова",
        noiseLevel: 74
    },
    {
        id: "NS-03",
        district: "Шевченківський",
        location: "просп. Чорновола",
        noiseLevel: 83
    }
];

const system = new MonitoringSystem();

const sensors = sensorsData.map(
    data => NoiseSensor.fromObject(data)
);

sensors.forEach(sensor => system.addSensor(sensor));

const container = document.getElementById("sensors");

function renderSensorCard(sensor) {

    const status = sensor.getStatus();

    const card = document.createElement("div");

    card.className = `sensor-card ${status}`;

    card.innerHTML = `
        <h3>${sensor.id}</h3>
        <p>Район: ${sensor.district}</p>
        <p>Адреса: ${sensor.location}</p>
        <h2>${sensor.noiseLevel} dB</h2>
        <p class="status">${status}</p>
        <p>Вимірювань: ${sensor.measurements.length}</p>
    `;

    return card;
}

function renderSensors(items = system.sensors) {

    container.innerHTML = "";

    items.forEach(sensor => {
        container.appendChild(renderSensorCard(sensor));
    });

    document.getElementById("total").textContent =
        system.sensors.length;

    document.getElementById("average").textContent =
        system.getAverageNoiseLevel().toFixed(2) + " dB";

    document.getElementById("critical").textContent =
        system.getCriticalSensors().length;
}

document.getElementById("district")
    .addEventListener("change", event => {

        const district = event.target.value;

        if (district === "all") {
            renderSensors();
        } else {
            renderSensors(
                system.getSensorsByDistrict(district)
            );
        }
    });

document.getElementById("criticalBtn")
    .addEventListener("click", () => {
        renderSensors(system.getCriticalSensors());
    });

document.getElementById("allBtn")
    .addEventListener("click", () => {
        document.getElementById("district").value = "all";
        renderSensors();
    });

document.getElementById("measurementForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        const id = document.getElementById("sensorId")
            .value.trim().toUpperCase();

        const value = Number(
            document.getElementById("noiseValue").value
        );

        const message = document.getElementById("message");

        try {
            const sensor = system.findSensorById(id);

            if (!sensor) {
                throw new Error("Датчик не знайдено");
            }

            const measurement = new NoiseMeasurement(value);

            sensor.addMeasurement(measurement);

            message.textContent = "Вимірювання додано успішно!";
            message.style.color = "green";

            document.getElementById("district").value = "all";

            renderSensors();

            event.target.reset();

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "red";
        }
    });

// Перевірка класів

console.log("Усі датчики:", system.sensors);

console.log(
    "Пошук NS-02:",
    system.findSensorById("NS-02")
);

console.log(
    "Галицький район:",
    system.getSensorsByDistrict("Галицький")
);

console.log(
    "Критичні датчики:",
    system.getCriticalSensors()
);

console.log(
    "Середній рівень:",
    system.getAverageNoiseLevel().toFixed(2)
);

// Перевірка prototype

const sensorA = new NoiseSensor(
    "TEST-01", "Галицький", "Тестова адреса", 50
);

const sensorB = new NoiseSensor(
    "TEST-02", "Франківський", "Тестова адреса", 60
);

console.log("Prototype:");

console.log(sensorA.getStatus === sensorB.getStatus);
console.log(Object.hasOwn(sensorA, "noiseLevel"));
console.log(Object.hasOwn(sensorA, "getStatus"));

// Перевірка незалежності екземплярів

sensorA.updateNoiseLevel(90);

console.log("Sensor A:", sensorA.noiseLevel);
console.log("Sensor B:", sensorB.noiseLevel);

// Перевірка наслідування

const mobileSensor = new MobileNoiseSensor(
    "MS-01",
    "Галицький",
    "Мобільна станція",
    65,
    15
);

console.log("Мобільний датчик:", mobileSensor);

console.log(
    "Потребує заряджання:",
    mobileSensor.needsCharging()
);

renderSensors();