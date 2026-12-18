import { Router } from "express";
import sensors from "../data/sensors.js";

const router = Router();

let nextId = Math.max(0, ...sensors.map(s => s.id)) + 1;

// Перевірка даних датчика
function validSensor(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return false;
    }

    return (
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.district === "string" &&
        data.district.trim() !== "" &&
        typeof data.noiseLevel === "number" &&
        Number.isFinite(data.noiseLevel) &&
        data.noiseLevel >= 0 &&
        data.noiseLevel <= 120 &&
        (data.status === "active" || data.status === "inactive")
    );
}

// Перевірка ID
function parseId(value) {
    const id = Number(value);

    return Number.isSafeInteger(id) && id > 0
        ? id
        : null;
}

// GET — отримання всіх датчиків та фільтрація
router.get("/", (req, res) => {
    const { status, district } = req.query;

    let result = sensors;

    if (status !== undefined) {
        result = result.filter(
            sensor => sensor.status === status
        );
    }

    if (district !== undefined) {
        result = result.filter(
            sensor => sensor.district === district
        );
    }

    res.json(result);
});

// GET — статистика датчиків
router.get("/stats", (req, res) => {
    const total = sensors.length;

    const active = sensors.filter(
        sensor => sensor.status === "active"
    ).length;

    const inactive = sensors.filter(
        sensor => sensor.status === "inactive"
    ).length;

    const averageNoiseLevel = total
        ? sensors.reduce(
            (sum, sensor) => sum + sensor.noiseLevel, 0
        ) / total
        : 0;

    res.json({
        total,
        active,
        inactive,
        averageNoiseLevel
    });
});

// GET — активні датчики
router.get("/active", (req, res) => {
    res.json(
        sensors.filter(sensor => sensor.status === "active")
    );
});

// GET — неактивні датчики
router.get("/inactive", (req, res) => {
    res.json(
        sensors.filter(sensor => sensor.status === "inactive")
    );
});

// GET — отримання датчика за ID
router.get("/:id", (req, res) => {
    const id = parseId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            message: "Invalid sensor ID"
        });
    }

    const sensor = sensors.find(item => item.id === id);

    if (!sensor) {
        return res.status(404).json({
            message: "Sensor not found"
        });
    }

    res.json(sensor);
});

// POST — створення датчика
router.post("/", (req, res) => {
    if (!validSensor(req.body)) {
        return res.status(400).json({
            message: "Invalid sensor data"
        });
    }

    const { name, district, noiseLevel, status } = req.body;

    const sensor = {
        id: nextId++,
        name: name.trim(),
        district: district.trim(),
        noiseLevel,
        status
    };

    sensors.push(sensor);

    res.status(201).json(sensor);
});

// PUT — оновлення датчика
router.put("/:id", (req, res) => {
    const id = parseId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            message: "Invalid sensor ID"
        });
    }

    const sensor = sensors.find(item => item.id === id);

    if (!sensor) {
        return res.status(404).json({
            message: "Sensor not found"
        });
    }

    if (!validSensor(req.body)) {
        return res.status(400).json({
            message: "Invalid sensor data"
        });
    }

    const { name, district, noiseLevel, status } = req.body;

    sensor.name = name.trim();
    sensor.district = district.trim();
    sensor.noiseLevel = noiseLevel;
    sensor.status = status;

    res.json(sensor);
});

// DELETE — видалення датчика
router.delete("/:id", (req, res) => {
    const id = parseId(req.params.id);

    if (id === null) {
        return res.status(400).json({
            message: "Invalid sensor ID"
        });
    }

    const index = sensors.findIndex(
        item => item.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Sensor not found"
        });
    }

    sensors.splice(index, 1);

    res.status(204).send();
});

export default router;