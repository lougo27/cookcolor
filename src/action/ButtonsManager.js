import '../style.css';
import * as THREE from "three";
import { gsap } from "gsap";

import {DraggableBottle} from "./DraggableBottle.js";
import {Mix} from "./mix.js";
import {SelectBottle} from "./SelectBottle.js";
import {Seche} from "./seche.js";


export class ButtonsManager {
    constructor(camera, assets, anim, peindrePartie) {
        console.log(assets)
        this.config = {
            right: { camera: { lookAtMesh: assets.tableDroite, position: { x: -0.8, y: 2.5, z: -3 }, rotation: { x: 0, y: 0, z: 0 } } },
            left: { camera: { lookAtMesh: assets.tableGauche, position: { x: -3, y: 2.5, z: -0.8 }, rotation: { x: 0, y: 0, z: 0 } } },
            center: { camera: { lookAtMesh: assets.toile, position: { x: -3, y: 2, z: -3 }, rotation: { x: 0, y: 0, z: 0 } } },
            etagere: { camera: { lookAtMesh: assets.repereEtagere, position: { x: -3, y: 2.5, z: -0.8 }, rotation: { x: 0, y: 0, z: 0 } } }
        }
        this.currentState = "center"
        this.camera = camera;
        this.canvas = document.querySelector("canvas");
        this.camera.previousLookAt = new THREE.Vector3(assets.toile.position.x, assets.toile.position.y, assets.toile.position.z);
        this.camera.previousPosition = new THREE.Vector3(this.config.center.camera.position.x, this.config.center.camera.position.y, this.config.center.camera.position.z);
        this.assets = assets
        this.anim = anim

        this.initSelector();
        this.mixAnimation = new Mix(camera, assets, anim, peindrePartie, () => this.currentState === "center");
        this.selectBottle = new SelectBottle(camera, assets, this.mixAnimation, peindrePartie);
        this.seche = new Seche(camera, assets, this.mixAnimation.classTask, () =>
            this.currentState === "left" && this.mixAnimation.classTask.getCurrentTask().id === 5
        );

        this.setRotationEspaceTravail();
        this.setRotationEspaceSeche();
        this.setRotationToile();
        this.setRotationEtagere(this.draggableBottle);
        this.setRotationTravail();

        this.directionalEspaceTravail.style.display = "flex";
        this.directionalEspaceSeche.style.display = "flex";
    }

    initSelector() {
        this.directionalButtonTravail = document.getElementById("directionalButtonTravail");
        this.directionalButtonSeche = document.getElementById("directionalButtonSeche");
        this.directionalButtonToile = document.getElementById("directionalButtonToile");
        this.etagereButton = document.getElementById("etagereButton");
        this.travailButton = document.getElementById("travailButton");

        this.directionalEspaceTravail = document.querySelector(".directionalEspaceTravail");
        this.directionalEspaceSeche = document.querySelector(".directionalEspaceSeche");
        this.directionalToile = document.querySelector(".directionalToile");
        this.circle = document.querySelector(".circle");
    }

    setRotation() {
        this.canvas.style.cursor = "auto";
        const initialRotation = new THREE.Vector3(this.camera.previousLookAt.x, this.camera.previousLookAt.y, this.camera.previousLookAt.z);
        const goalPositionRotation = this.config[this.currentState].camera.lookAtMesh.position;

        gsap.to(initialRotation, {
            x: goalPositionRotation.x,
            y: goalPositionRotation.y,
            z: goalPositionRotation.z,
            duration: 2,
            onUpdate: () => {
                this.camera.lookAt(initialRotation);
            },
            onComplete: () => {
                this.camera.previousLookAt = goalPositionRotation
            }
        });
    }

    setPosition() {
        const initialPosition = new THREE.Vector3(this.camera.previousPosition.x, this.camera.previousPosition.y, this.camera.previousPosition.z);
        const goalPosition = new THREE.Vector3(this.config[this.currentState].camera.position.x, this.config[this.currentState].camera.position.y, this.config[this.currentState].camera.position.z);

        gsap.to(initialPosition, {
            x: goalPosition.x,
            y: goalPosition.y,
            z: goalPosition.z,
            duration: 2,
            onUpdate: () => {
                this.camera.position.set(initialPosition.x, initialPosition.y, initialPosition.z);
            },
            onComplete: () => {
                this.camera.previousPosition = goalPosition
            }
        });
    }

    setRotationEspaceTravail() {
        // this.EspaceTravailRotation = new EspaceTravailRotation(this.camera, this.assets.tableGauche);
        this.directionalButtonTravail.addEventListener("click", () => {
            // this.EspaceTravailRotation.setRotation()
            this.currentState = "right"
            this.setDraggableBottleEnabled(false);
            this.selectBottle.setActive(true);
            this.mixAnimation.setActive(true);
            // gsap.to(this.camera.position, {z: -3, x: -0.8, y: 2.5, duration: 2});
            this.setPosition();
            this.setRotation();
            this.hideButtons();
            this.directionalToile.style.display = "flex";
            this.directionalToile.classList.remove("right");
            this.directionalToile.classList.add("left");
            this.etagereButton.style.display = "flex";
        });
    }

    setRotationEspaceSeche() {
        // new EspaceSecheRotation(this.camera, this.assets.tableGauche);
        this.directionalButtonSeche.addEventListener("click", () => {
            this.currentState = "left"
            this.setDraggableBottleEnabled(false);
            this.selectBottle.setActive(false);
            this.mixAnimation.setActive(false);
            // gsap.to(this.camera.position, {z: -0.8, x: -3, y: 2.5, duration: 2});
            this.setPosition();
            this.setRotation();
            this.hideButtons()
            this.directionalToile.style.display = "flex";
            this.directionalToile.classList.remove("left");
            this.directionalToile.classList.add("right");

        });
    }

    setRotationToile() {
        // new EspaceSecheRotation(this.camera, this.assets.tableGauche);
        console.log("ici")
        this.directionalButtonToile.addEventListener("click", () => {
            console.log("click")

            this.currentState = "center"
            this.setDraggableBottleEnabled(false);
            this.selectBottle.setActive(false);
            this.mixAnimation.setActive(false);
            // gsap.to(this.camera.position, {z: -3, x: -3, y: 2, duration: 2});
            this.setPosition();
            this.setRotation();
            this.hideButtons();
            this.directionalEspaceTravail.style.display = "flex";
            this.directionalEspaceSeche.style.display = "flex";
        });
    }

    setRotationEtagere() {
        this.etagereButton.addEventListener("click", () => {
            this.currentState = "etagere"
            this.selectBottle.setActive(false);
            this.mixAnimation.setActive(false);
            console.log("click etagere")
            // this.setPosition();
            this.setRotation();
            this.hideButtons();
            this.travailButton.style.display = "flex";
            this.directionalToile.style.display = "flex";
            this.setDraggableBottleEnabled(true);
            console.log(this.camera)
        });
    }

    setRotationTravail() {
        this.travailButton.addEventListener("click", () => {
            this.currentState = "right";
            this.setDraggableBottleEnabled(false);
            this.selectBottle.setActive(true);
            this.setPosition();
            this.setRotation();
            this.hideButtons();
            this.mixAnimation.setActive(true);
            this.directionalToile.style.display = "flex";
            this.etagereButton.style.display = "flex";
        });
    }

    setDraggableBottleEnabled(enabled) {
        if (!this.draggableBottle && enabled) {
            this.draggableBottle = new DraggableBottle(this.camera, this.assets);
        }
        if (this.draggableBottle) {
            this.draggableBottle.setActive(enabled);
        }
    }

    hideButtons() {
        this.directionalEspaceTravail.style.display = "none";
        this.directionalEspaceSeche.style.display = "none";
        this.directionalToile.style.display = "none";
        this.etagereButton.style.display = "none";
        this.travailButton.style.display = "none";
    }


    // setFlash() {
    //     gsap.to(this.circle.style, {opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: 'power1.inOut'});
    // }

}