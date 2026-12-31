import '../style.css';
import * as THREE from "three";

export class Peindre {
    constructor(camera, assets, peindrePartie, canvas, isInToile, peutPeindre, classTask) {
        console.log("on peut peindre")
        this.peindrePartie = peindrePartie;
        this.pot = assets.pot;
        this.liquidePot = assets.liquidePot;
        this.classTask = classTask;
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.canvas = canvas;
        this.camera = camera;
        this.isInToile = isInToile;
        this.peutPeindre = peutPeindre;
        this.etatPeinture = false;
        this.isFinished = false;
        this.tache = this.classTask.getCurrentTask();
        this.zonesPeintes = this.tache.zonesPeintes;
        this.zonesAPeindre = this.tache.zoneApeindre
            .filter((zone) => !this.zonesPeintes.includes(zone))
            .map((zone) => {
                const mesh = this.peindrePartie[zone];
                return mesh;
            });
        this.contourMaterial = new THREE.LineBasicMaterial({
            color: 0x168cff,
            depthTest: false,
            toneMapped: false,
        });
        this.contours = new Map();
        this.zonesAPeindre.forEach((zone) => this.ajouterContour(zone));

        this.canvas.addEventListener('click', (event) => {
            if (this.isFinished || !this.isInToile()) {
                this.etatPeinture = false;
                this.canvas.style.cursor = "auto";
                return;
            }

            this.pointer.x = (event.clientX / this.canvas.clientWidth) * 2 - 1;
            this.pointer.y = -(event.clientY / this.canvas.clientHeight) * 2 + 1;
            this.raycaster.setFromCamera(this.pointer, this.camera);
            const potHit = this.raycaster.intersectObject(this.pot, false)[0];

            if (potHit) {
                this.etatPeinture = this.peutPeindre();
                this.canvas.style.cursor = this.etatPeinture ? "url('/cursorPaint.svg'), auto" : "auto";
            }

            if (!this.peutPeindre()) {
                this.etatPeinture = false;
                this.canvas.style.cursor = "auto";
            }

            if (!this.etatPeinture || !this.peindrePartie) return;

            const peindreHit = this.raycaster.intersectObjects(this.zonesAPeindre, false)[0];
            if (peindreHit) {
                peindreHit.object.material.color.copy(this.liquidePot.material.color);
                this.zonesPeintes.push(peindreHit.object.name);
                this.zonesAPeindre = this.zonesAPeindre.filter((zone) => zone !== peindreHit.object);
                this.retirerContour(peindreHit.object);

                if (this.zonesPeintes.length === this.tache.zoneApeindre.length) {
                    this.terminerTache();
                }
            }
        });
    }

    ajouterContour(zone) {
        const contour = new THREE.LineSegments(
            new THREE.EdgesGeometry(zone.geometry, 180),
            this.contourMaterial,
        );
        contour.renderOrder = 1;
        zone.add(contour);
        this.contours.set(zone, contour);
    }

    retirerContour(zone) {
        const contour = this.contours.get(zone);
        if (!contour) return;

        zone.remove(contour);
        contour.geometry.dispose();
        this.contours.delete(zone);
    }

    terminerTache() {
        this.annuler();
        if (this.tache.id === 2) {
            this.classTask.setCurrenttask(this.classTask.tasks.task3);
        } else if (this.tache.id === 1) {
            this.classTask.setCurrenttask(this.classTask.tasks.task2);
        } else if (this.tache.id === 3) {
            this.classTask.setCurrenttask(this.classTask.tasks.task1);
        } else if (this.tache.id === 4) {
            this.classTask.setCurrenttask(this.classTask.tasks.task5);
        }
        // this.classTask.setCurrenttask(this.classTask.tasks.task3);
    }

    annuler() {
        this.isFinished = true;
        this.etatPeinture = false;
        this.canvas.style.cursor = "auto";
        this.zonesAPeindre.forEach((zone) => this.retirerContour(zone));
        this.contourMaterial.dispose();
    }

}