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
        this.positionFinaleX = [-0.72, -0.94, -1.16, -1.38, -1.6,];
        this.nextPositionIndex = 0;
        this.positionQueue = [];
        this.isMoving = false;
        this.movingIngredient = null;

        this.bottlesMadelaine = {
            farine: { bottle: this.assets.farine, positionDepart: { x: this.assets.farine.position.x, y: this.assets.farine.position.y, z: this.assets.farine.position.z }, positionFinale: { x: -1.025, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            oeuf: { bottle: this.assets.oeuf, positionDepart: { x: this.assets.oeuf.position.x, y: this.assets.oeuf.position.y, z: this.assets.oeuf.position.z }, positionFinale: { x: -1.25, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            beurre: { bottle: this.assets.beurre, positionDepart: { x: this.assets.beurre.position.x, y: this.assets.beurre.position.y, z: this.assets.beurre.position.z }, positionFinale: { x: -1.475, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            sucre: { bottle: this.assets.sucre, positionDepart: { x: this.assets.sucre.position.x, y: this.assets.sucre.position.y, z: this.assets.sucre.position.z }, positionFinale: { x: -0.5, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
            fleurOranger: { bottle: this.assets.fleurOranger, positionDepart: { x: this.assets.fleurOranger.position.x, y: this.assets.fleurOranger.position.y, z: this.assets.fleurOranger.position.z }, positionFinale: { x: this.assets.lait.position.x, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: false },
            levureChimique: { bottle: this.assets.levureChimique, positionDepart: { x: this.assets.levureChimique.position.x, y: this.assets.levureChimique.position.y, z: this.assets.levureChimique.position.z }, positionFinale: { x: -1.6, y: this.assets.lait.position.y, z: this.assets.lait.position.z }, movible: true },
        }

        this.currentIngredient = null;
        this.isActive = false;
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

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();

        canvas.addEventListener('click', (event) => {
            if (!this.isActive) return;
            // récupérer les coordonnées du clic de la souris par rapport au canvas
            const bounds = canvas.getBoundingClientRect();
            pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
            // Mettre à jour le raycaster avec les coordonnées de la souris et la caméra
            raycaster.setFromCamera(pointer, this.camera);
            const intersection = raycaster.intersectObjects(bottles, true)[0];
            if (intersection === undefined) return;

            // Intersection = l'objet que le raycaster a touché. On récupère l'ingrédient associé à cet objet et on le stocke dans selectedBottle
            const ingredient = intersection.object.userData.ingredient;
            const selectedBottle = this.bottlesMadelaine[ingredient];
            if (!selectedBottle || selectedBottle.movible === false) return;

            if (selectedBottle.positionIndex === undefined) {
                if (this.nextPositionIndex >= this.positionFinaleX.length) {
                    console.warn("Il n'y a plus de position finale disponible.");
                    return;
                }

                selectedBottle.positionIndex = this.nextPositionIndex;
                this.nextPositionIndex++;
            }

            if (this.isMoving) {
                if (ingredient !== this.movingIngredient && !this.positionQueue.includes(ingredient)) {
                    this.positionQueue.push(ingredient);
                }
                return;
            }

            this.currentIngredient = ingredient;
            console.log(this.currentIngredient);
            this.setPosition();
        });
    }

    setActive(active) {
        this.isActive = active;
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
        const finalX = this.positionFinaleX[selectedBottle.positionIndex];
        this.isMoving = true;
        this.movingIngredient = this.currentIngredient;

        const movement = gsap.timeline({
            onComplete: () => {
                this.isMoving = false;
                this.movingIngredient = null;

                if (this.positionQueue.length > 0) {
                    this.currentIngredient = this.positionQueue.shift();
                    console.log(this.currentIngredient);
                    this.setPosition();
                }
            },
        });

        movement.to(bottlePosition, {
            z: selectedBottle.positionFinale.z,
            y: bottlePosition.y + 0.1,
            duration: 0.8,
            ease: "power2.inOut",
        });

        movement.to(bottlePosition, {
            x: finalX,
            duration: 0.8,
            ease: "power2.inOut",
        });

        movement.to(bottlePosition, {
            y: selectedBottle.positionFinale.y,
            duration: 0.6,
            ease: "power2.inOut",
        });
    }
}