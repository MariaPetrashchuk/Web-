export class NoiseMeasurement {

    constructor(value, measuredAt = new Date()) {
        this.value = value;
        this.measuredAt = new Date(measuredAt);

        if (!this.isValid()) {
            throw new Error("Некоректне вимірювання");
        }
    }

    isValid() {
        return Number.isFinite(this.value) &&
               this.value >= 0 &&
               this.value <= 200 &&
               !Number.isNaN(this.measuredAt.getTime());
    }

    toString() {
        return `${this.value} dB — ${
            this.measuredAt.toLocaleString("uk-UA")
        }`;
    }
}