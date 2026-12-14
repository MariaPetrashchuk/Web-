import { NoiseSensor } from "../models/NoiseSensor.js";

export class MonitoringSystem {

    constructor() {
        this.sensors = [];
    }

    addSensor(sensor) {

        if (!(sensor instanceof NoiseSensor)) {
            throw new Error("Очікується NoiseSensor");
        }

        const exists = this.sensors.some(
            item => item.id === sensor.id
        );

        if (exists) {
            throw new Error("Датчик вже існує");
        }

        this.sensors.push(sensor);
    }

    findSensorById(id) {
        return this.sensors.find(
            sensor => sensor.id === id
        );
    }

    getSensorsByDistrict(district) {
        return this.sensors.filter(
            sensor => sensor.district === district
        );
    }

    getCriticalSensors() {
        return this.sensors.filter(
            sensor => sensor.getStatus() === "critical"
        );
    }

    getAverageNoiseLevel() {

        if (this.sensors.length === 0) {
            return 0;
        }

        const sum = this.sensors.reduce(
            (total, sensor) => total + sensor.noiseLevel,
            0
        );

        return sum / this.sensors.length;
    }
}