import * as THREE from "three";

export class Seche {
    constructor(camera, assets, classTask, isInSeche) {
        this.camera = camera;
        this.assets = assets;
        this.canvas = document.querySelector("canvas");
        this.isInSeche = isInSeche;
        this.assets.seche = this;

        const time = classTask.tasks.task5.time;
        const hours = String(Math.floor(time / 3600)).padStart(2, "0");
        const minutes = String(Math.floor(time % 3600 / 60)).padStart(2, "0");

        this.controls = [
            this.createControl("Temps", "time", hours + ":" + minutes, assets.minuteur),
            this.createControl("Température", "number", classTask.tasks.task5.temperature, assets.termometre, " °C"),
        ];
    }

    createControl(label, type, value, object, suffix = "") {
        const control = document.createElement("label");
        control.className = "secheControl";
        control.append(label + " ");

        const input = document.createElement("input");
        input.type = type;
        input.value = value;
        if (type === "time") input.step = 60;
        control.append(input, suffix);
        document.body.appendChild(control);

        return { control, object };
    }

    update() {
        if (!this.isInSeche()) {
            this.controls.forEach(({ control }) => control.style.display = "none");
            return;
        }

        for (const { control, object } of this.controls) {
            const position = object.position.clone();
            position.x += 1;
            position.project(this.camera);
            const canvas = this.canvas.getBoundingClientRect();

            control.style.display = "block";
            control.style.left = (canvas.left + (position.x + 1) * canvas.width / 2) + "px";
            control.style.top = (canvas.top + (1 - position.y) * canvas.height / 2) + "px";
        }
    }
}
