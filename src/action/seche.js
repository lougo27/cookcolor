import * as THREE from "three";
import { gsap } from "gsap";

export class Seche {
    constructor(camera, assets, classTask, isInSeche) {
        this.camera = camera;
        this.assets = assets;
        this.canvas = document.querySelector("canvas");
        this.isInSeche = isInSeche;
        this.task = classTask.tasks.task5;
        this.assets.seche = this;

        this.controls = [
            this.createControl("time", "00:00", assets.minuteur),
            this.createControl("number", 0, assets.termometre, " °C"),
        ];
        this.finished = false;
        this.controls.forEach(({ control }) => {
            control.querySelector("input").addEventListener("input", () => this.verifier());
        });
    }

    createControl(type, value, object, suffix = "") {
        const control = document.createElement("label");
        control.className = "secheControl";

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

    verifier() {
        if (this.finished) return;

        const time = this.controls[0].control.querySelector("input").value.split(":").map(Number);
        const minutes = time[0] * 60 + time[1];
        const temperature = Number(this.controls[1].control.querySelector("input").value);

        if (minutes !== this.task.time || temperature !== this.task.temperature) return;

        this.finished = true;
        const fin = document.createElement("div");
        fin.className = "endScreen";
        fin.textContent = "Fin";
        document.body.appendChild(fin);
        gsap.fromTo(fin, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.out" });
    }
}
