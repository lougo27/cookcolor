import '../style.css';
import * as THREE from "three";
import { gsap } from "gsap";
import { DragControls } from 'three/examples/jsm/controls/DragControls.js';

export class DraggableBottle {
    constructor(camera, assets) {
        console.log("DraggableBottle initialized");
        console.log(assets)
        this.assets = assets;
        this.camera = camera;
        console.log("Vérification des assets :", this.assets);

        this.bottlesMadelaine = {
            farine: { bottle: this.assets.farine, positionDepart: { x: this.assets.farine.position.x, y: this.assets.farine.position.y, z: this.assets.farine.position.z }, positionFinale: { x: -1.025, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            oeuf: { bottle: this.assets.oeuf, positionDepart: { x: this.assets.oeuf.position.x, y: this.assets.oeuf.position.y, z: this.assets.oeuf.position.z }, positionFinale: { x: -1.25, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            beurre: { bottle: this.assets.beurre, positionDepart: { x: this.assets.beurre.position.x, y: this.assets.beurre.position.y, z: this.assets.beurre.position.z }, positionFinale: { x: -1.475, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            sucre: { bottle: this.assets.sucre, positionDepart: { x: this.assets.sucre.position.x, y: this.assets.sucre.position.y, z: this.assets.sucre.position.z }, positionFinale: { x: -0.5, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            fleurOranger: { bottle: this.assets.fleurOranger, positionDepart: { x: this.assets.fleurOranger.position.x, y: this.assets.fleurOranger.position.y, z: this.assets.fleurOranger.position.z }, positionFinale: { x: this.assets.lait.position.x, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: false },
            levureChimique: { bottle: this.assets.levureChimique, positionDepart: { x: this.assets.levureChimique.position.x, y: this.assets.levureChimique.position.y, z: this.assets.levureChimique.position.z }, positionFinale: { x: -1.6, y: this.assets.lait.position.y, z: this.assets.lait.position.z - 0.3 }, movible: true },
        }

        this.currentIngredient = null;
        this.setMove();
        // this.setDragable();
    }

    setMove() {
        const bottles = [];
        Object.keys(this.bottlesMadelaine).forEach((ingredient) => {
            const bottle = this.bottlesMadelaine[ingredient].bottle;
            bottle.userData.ingredient = ingredient;
            bottles.push(bottle); 
        });

        const canvas = document.querySelector('canvas');
        if (!canvas) {
            throw new Error("Impossible de détecter les bouteilles : canvas introuvable.");
        }

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        canvas.addEventListener('click', (event) => {
            const bounds = canvas.getBoundingClientRect();
            pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

            raycaster.setFromCamera(pointer, this.camera);
            const intersection = raycaster.intersectObjects(bottles, true)[0];
            if (!intersection) return;

            this.currentIngredient = intersection.object.userData.ingredient;
            console.log(this.currentIngredient);
            this.setPosition();
        });
    }

    // setDragable() {
    //     const canvas = document.querySelector('canvas');
    //     const objectsToDrag = Object.values(this.bottlesMadelaine).map(item => {
    //         item.bottle.userData.config = item; 
    //         return item.bottle;
    //     });

    //     const controls = new DragControls(objectsToDrag, this.camera, canvas);

    //     controls.addEventListener('dragend', (event) => {
    //         const bottle = event.object;
    //         const { positionDepart, positionFinale } = bottle.userData.config;

    //         const targetVector = new THREE.Vector3(positionFinale.x, positionFinale.y, positionFinale.z);
    //         const distance = bottle.position.distanceTo(targetVector);

    //         if (distance < 0.8) { // Seuil de tolérance pour aimanter sur la table
    //             gsap.to(bottle.position, {
    //                 x: positionFinale.x,
    //                 y: positionFinale.y,
    //                 z: positionFinale.z,
    //                 duration: 0.4,
    //                 ease: "back.out(1.7)"
    //             });
    //         } else {
    //             // Sinon, retour à la position de départ
    //             gsap.to(bottle.position, {
    //                 x: positionDepart.x,
    //                 y: positionDepart.y,
    //                 z: positionDepart.z,
    //                 duration: 0.5,
    //                 ease: "power2.out"
    //             });
    //         }
    //     });
    // }

    setPosition() {
        if (!this.currentIngredient) {
            console.error("Aucune bouteille sélectionnée.");
            return;
        }
        const selectedBottle = this.bottlesMadelaine[this.currentIngredient];
        if (!selectedBottle) {
            console.error("La bouteille cliquée n'a pas d'ingrédient associé.");
            return;
        }
        if (selectedBottle.movible === false) {
            return;
        }

        const bottlePosition = selectedBottle.bottle.position;
        // On décompose le mouvement GSAP
        const movement = gsap.timeline();

        movement.to(bottlePosition, {
            z: bottlePosition.z - 0.4,
            duration: 0.5,
            ease: "power2.out",
        });

        movement.to(bottlePosition, {
            x: selectedBottle.positionFinale.x,
            y: selectedBottle.positionFinale.y,
            z: selectedBottle.positionFinale.z,
            duration: 1.5,
            ease: "power2.inOut",
        });
    }
}