import '../style.css';
import * as THREE from "three";
import { gsap } from "gsap";

export class Mix {
    constructor(camera, assets, anim) {
        this.camera = camera;
        // DETECTER LE DOUBLE CLICK SUR LE POT
        this.canvas = document.querySelector('canvas');
        this.pointer = new THREE.Vector2();
        this.raycaster = new THREE.Raycaster();
        // LES ELEMENTS 3D
        this.assets = assets;
        this.pot = this.assets.pot;
        // LES INGREDIENTS AJOUTES
        this.ingredients = [];
        this.combinationsPromise = fetch("/json/combinaisons.json").then((response) => response.json())
        // L'ANIMATION DU POT
        this.animation = [
            anim.mix
        ];
        // LE MIXER POUR L'ANIMATION
        this.mixer = new THREE.AnimationMixer(this.pot.parent);
        this.isActive = false;
        this.isUpdating = false;
        this.updateMixer = (_time, deltaTime) => this.mixer.update(deltaTime / 1000);
        this.setMix();
    }

    // L'AJOUT DES INGREDIENTS DANS LE TABLEAU
    addIngredient(ingredient) {
        if (!this.ingredients.includes(ingredient)) {
            this.ingredients.push(ingredient);
        }
    }

    
    setMix() {
        this.canvas.addEventListener('dblclick', (event) => {
            if (!this.isActive) return; // si c'est pas actif, on ne fait rien
            // TRUC RAYON RAYCASTER
            const bounds = this.canvas.getBoundingClientRect();
            this.pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            this.pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
            this.raycaster.setFromCamera(this.pointer, this.camera);
            const potHit = this.raycaster.intersectObject(this.pot, false)[0];

            if (potHit) {
                this.setAnimation();
            }
        });
    }

    async setAnimation() {
        if (!this.animation[0]) {
            return;
        }

        if (this.ingredients.length === 0) {
            // PETITE ALERTE
            console.warn("Ajoute au moins un ingrédient avant de mélanger.");
            return;
        }

        const combinations = await this.combinationsPromise;
        const combinationKey = [...this.ingredients].sort().join("+"); // Merci AgentIA google pour le coup, c'est pour tranforemer le tableau avec un petit + comme le JSON
        const color = combinations[combinationKey]; // On dit combinationKey car key c'est la clé du JSON

        if (!color) {
            return;
        }

        // COULEUR DU LIQUIDE DANS LE POT
        this.assets.liquidePot.material.color.set(color);

        this.action = this.mixer.clipAction(this.animation[0]);
        this.action.setLoop(THREE.LoopOnce, 1);
        // this.action.clampWhenFinished = true; // Pour garder la dernière image de l'animation
        this.action.reset().play(); // Pour rejouer l'animation à chaque double-clic

        if (!this.isUpdating) {
            gsap.ticker.add(this.updateMixer);
            this.isUpdating = true;
        }
    }

    setActive(active) {
        this.isActive = active;
    }
}