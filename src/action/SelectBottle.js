import * as THREE from "three";
import { gsap } from "gsap";

export class SelectBottle {
    constructor(camera, assets, mix) {
        this.camera = camera;
        this.mix = mix;
        // C'est les data on ajoute pour transférer a mix
        assets.farine.userData.ingredient = "farine";
        assets.oeuf.userData.ingredient = "oeuf";
        assets.beurre.userData.ingredient = "beurre";
        assets.sucre.userData.ingredient = "sucre";
        assets.fleurOranger.userData.ingredient = "fleurOranger";
        assets.levureChimique.userData.ingredient = "levure";
        assets.lait.userData.ingredient = "lait";
        this.bottles = [
            assets.farine,
            assets.oeuf,
            assets.beurre,
            assets.sucre,
            assets.fleurOranger,
            assets.levureChimique,
            assets.lait,
        ];
        this.pot = assets.pot;
        this.tableY = assets.lait.position.y;
        this.canvas = document.querySelector('canvas');

        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.isActive = false;
        this.selectedBottle = null;
        this.outline = null;
        this.isMoving = false;

        this.canvas.addEventListener('click', (event) => {
            if (this.isActive === false || this.isMoving) return;
            
            // récupérer les coordonnées du clic de la souris par rapport au canvas
            const bounds = this.canvas.getBoundingClientRect();
            this.pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            this.pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
            this.raycaster.setFromCamera(this.pointer, this.camera);
            const bottlesOnTable = this.bottles.filter((bottle) => this.isOnTable(bottle));
            const hit = this.raycaster.intersectObjects(bottlesOnTable, false)[0];
            const potHit = this.raycaster.intersectObject(this.pot, false)[0];

            if (hit) {
                this.setSelectBottle(hit.object);
            } else if (potHit && this.selectedBottle) {
                this.setPourBottle();
            } else if (!potHit) {
                this.setSelectBottle(null);
            }
        });
    }

    isOnTable(bottle) {
        return Math.abs(bottle.position.y - this.tableY) < 0.15;
    }

    setActive(active) {
        this.isActive = active;
        if (active === false) this.setSelectBottle(null);
    }

    setSelectBottle(bottle) {
        if (bottle === this.selectedBottle) return;
        if (this.outline) {
            this.selectedBottle.remove(this.outline);
            this.outlineMaterial.dispose();
        }

        this.selectedBottle = bottle;
        // console.log("coucou",this.selectedBottle);
        // if (!!this.selectedBottle) {
        //     console.log("Selected bottle:", this.selectedBottle.name);
        //     if (this.potHit) {
        //         console.log("le pot est cliqué après bouteille")
        //     }
        // }
        this.outline = null;
        if (!bottle) return;

        this.outlineMaterial = new THREE.MeshBasicMaterial({
            color: 0x168cff,
            side: THREE.BackSide,
            depthWrite: false,
            toneMapped: false,
        });
        this.outline = bottle.clone();
        this.outline.position.set(0, 0, 0);
        this.outline.rotation.set(0, 0, 0);
        this.outline.scale.setScalar(1.04);
        this.outline.traverse((object) => {
            if (object.isMesh) {
                object.material = this.outlineMaterial;
                object.raycast = () => {};
            }
        });
        bottle.add(this.outline);
    }

    setPourBottle() {
        if (!this.selectedBottle || this.isMoving) return;

        const bottle = this.selectedBottle;
        // ingredient c'est la data de transfert pour mix.js
        const ingredient = bottle.userData.ingredient;

        this.pot.updateWorldMatrix(true, false);
        bottle.parent.updateWorldMatrix(true, false);
        const targetPosition = bottle.parent.worldToLocal(
            this.pot.getWorldPosition(new THREE.Vector3()), // Convertir la position du pot en coordonnées locales de la bouteille
        );
        this.isMoving = true;

        const movement = gsap.timeline({
            onComplete: () => {
                // Transférer l'ingrédient à la classe Mix
                this.mix.addIngredient(ingredient);
                gsap.delayedCall(1.5, () => movement.reverse());
            },
            onReverseComplete: () => {
                this.isMoving = false;
                this.setSelectBottle(null);
            },
        });

        movement.to(bottle.position, {
            y: targetPosition.y + 0.4,
            duration: 0.75,
            ease: "power2.inOut",
        });

        movement.to(bottle.position, {
            z: targetPosition.z,
            x: targetPosition.x - 0.3,
            duration: 1,
            ease: "power2.inOut",
        });

        movement.to(bottle.rotation, {
            z: bottle.rotation.z - Math.PI / 2,
            duration: 0.75,
            ease: "power2.inOut",
        }, "-=0.5");
    }

}