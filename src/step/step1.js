import '../style.css';
import * as THREE from "three";
import { gsap } from "gsap";

import { Zoom } from '../mouvementCam/zoom';
import { ButtonsManager } from '../action/ButtonsManager.js';

import {Task} from '../data/Task.js';

export class Step1 {
    constructor(camera, assets, anim, peindrePartie) {
        this.step1 = document.getElementById("step1Button")
        this.zoom = new Zoom(camera);
        this.assets = assets
        this.anim = anim
        this.buttonsManager = null;
        this.isInitializing = false;
        
        this.step1.addEventListener("click", () => {
            if (this.buttonsManager || this.isInitializing) return;

            this.isInitializing = true;
            this.zoom.setZoom();
            setTimeout(() => {
                console.log(this.assets)
                console.log(this.anim)
                this.buttonsManager = new ButtonsManager(camera, this.assets, this.anim, peindrePartie);
            }, 2000);
        });

        new Task();
    }
}