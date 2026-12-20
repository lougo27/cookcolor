import '../style.css';
import * as THREE from "three";
import { gsap } from "gsap";

export class Peindre {
    constructor(camera, assets, peindrePartie) {
        console.log("on peut peindre")
        alert("on peut peindre")
        this.peindrePartie = peindrePartie;
        this.pot = assets.pot;
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.canvas = document.querySelector('canvas');
        this.camera = camera;

        this.canvas.addEventListener('click', (event) => {
            this.pointer.x = (event.clientX / this.canvas.clientWidth) * 2 - 1;
            this.pointer.y = -(event.clientY / this.canvas.clientHeight) * 2 + 1;
            this.raycaster.setFromCamera(this.pointer, this.camera);
            const potHit = this.raycaster.intersectObject(this.pot, false)[0];
            if (potHit) {
                this.startPeindre();
            }
        });

        // document.body.style.cursor = "url('/potPeinture.png'), auto";
    }

    startPeindre() {
        console.log("peindre")
        document.body.style.cursor = "url('/potPeinture.png'), auto";
    }
}