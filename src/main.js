import './style.css';
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { ViewHelper } from 'three/addons/helpers/ViewHelper.js';
import { gsap } from "gsap";

import { Zoom } from './mouvementCam/zoom';
import { Step1 } from './step/step1';

class Application {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
        25,
        window.innerWidth / window.innerHeight,
        0.1,
        100,
    );

    renderer = new THREE.WebGLRenderer({
        antialias: true, // lisser les courbes
    });

    ambiantLight = new THREE.AmbientLight("#ffffff", 0.5)
    dirLight = new THREE.DirectionalLight(0xffffff, 1)
    sunLight = new THREE.DirectionalLight("#ffffff", 2);

    // tableGauche = ;


    viewHelper = new ViewHelper(this.camera, this.renderer.domElement);
    //controls = new OrbitControls(this.camera, this.renderer.domElement);

    constructor(parameters) {
        // Scene
        const background = document.createElement("canvas");
        background.width = 512;
        background.height = 256;
        const context = background.getContext("2d");
        const gradient = context.createLinearGradient(0, 0, 0, background.height);
        gradient.addColorStop(0, "#efeadc");
        gradient.addColorStop(1, "#c8bea9");
        context.fillStyle = gradient;
        context.fillRect(0, 0, background.width, background.height);
        for (const [x, y, radius] of [[80, 90, 110], [240, 180, 130], [410, 75, 120]]) {
            const cloud = context.createRadialGradient(x, y, 0, x, y, radius);
            cloud.addColorStop(0, "rgba(255, 255, 255, 0.25)");
            cloud.addColorStop(1, "rgba(255, 255, 255, 0)");
            context.fillStyle = cloud;
            context.fillRect(0, 0, background.width, background.height);
        }
        this.scene.background = new THREE.CanvasTexture(background);
        this.scene.fog = new THREE.Fog("#efeadc", 20, 35);
        // Camera
        this.camera.position.set(-10, 3, -10);
        // this.camera.rotation.x = Math.PI;
        // this.camera.lookAt(0, 1.5, 0);

        this.assets = [];
        this.anim = [];
        this.peindrePartie = [];

        //Lights
        this.sunLight.position.set(3, 5, 2);
        this.sunLight.castShadow = true;
        this.dirLight.position.set(0, 5, 0);
        this.dirLight.target.position.set(1, 0, 2);
        this.dirLight.castShadow = true;

        this.scene.add(this.ambiantLight, this.sunLight, this.dirLight, this.dirLight.target)

        // Appel fonctions
        this.setup();

        setTimeout(() => {

            this.camera.lookAt(this.assets.toile.position.x, this.assets.toile.position.y, this.assets.toile.position.z);
            this.createHelpers();

            // Appel class
            new Zoom(this.camera);
            new Step1(this.camera, this.assets, this.anim, this.peindrePartie);
            console.log(this.etagere)

            // // Controls
            // this.controls.enablePan = false; // empèche que les gens partent dans le vide 
            // this.controls.cursorStyle ="grab";
            // this.controls.autoRotate = true;
            // this.controls.autoRotateSpeed = 3;   
            // this.controls.enableDamping = true

            // Renderer
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            document.body.appendChild(this.renderer.domElement);


            // loop
            this.renderer.setAnimationLoop((time) => {
                this.renderer.render(this.scene, this.camera);
                if (this.assets.seche) this.assets.seche.update();
            });

            // Resize
            window.addEventListener("resize", () => {
                this.camera.aspect = window.innerWidth / window.innerHeight;
                this.camera.updateProjectionMatrix();

                this.renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }, 2000)
    }

    async setup() {
        const loader = new GLTFLoader();
        // const dracoLoader = new DRACOLoader();
        // this.dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");
        // this.loader.setDRACOLoader( dracoLoader );
        this.gltf = await loader.loadAsync('/glb_fichier/blenderProto4.glb');
        // gsap.to(toileMesh.position, {x: 2, duration: 1, delay: 5})
        // console.log(toileMesh)
        console.log(this.gltf.scene.children)
        this.toileMesh = this.gltf.scene.children.find((mesh) => mesh.name === "toile");
        this.tableGauche = this.gltf.scene.children.find((mesh) => mesh.name === "table_gauche");
        this.tableDroite = this.gltf.scene.children.find((mesh) => mesh.name === "table_droite");
        this.etagere = this.gltf.scene.children.find((mesh) => mesh.name === "beurre");
        this.reperePot = this.gltf.scene.children.find((mesh) => mesh.name === "reperePot");
        this.pot = this.reperePot.children.find((mesh) => mesh.name === "pot");
        this.assets.pot = this.pot
        this.liquidePot = this.reperePot.children.find((mesh) => mesh.name === "liquidePot");
        this.assets.liquidePot = this.liquidePot
        // this.assets.reperePot = this.reperePot
        this.assets.tableGauche = this.tableGauche
        this.assets.tableDroite = this.tableDroite
        this.assets.toile = this.toileMesh
        this.assets.etagere = this.etagere
        this.repereEtagere = this.gltf.scene.children.find((mesh) => mesh.name === "repere_etagere");
        this.assets.repereEtagere = this.repereEtagere

        this.farine = this.gltf.scene.children.find((mesh) => mesh.name === "farine");
        this.oeuf = this.gltf.scene.children.find((mesh) => mesh.name === "oeuf");
        this.beurre = this.gltf.scene.children.find((mesh) => mesh.name === "beurre");
        this.sucre = this.gltf.scene.children.find((mesh) => mesh.name === "sucre");
        this.fleurOranger = this.gltf.scene.children.find((mesh) => mesh.name === "fleur_oranger");
        this.levureChimique = this.gltf.scene.children.find((mesh) => mesh.name === "levure_chimique");
        this.lait = this.gltf.scene.children.find((mesh) => mesh.name === "lait");
        this.assets.lait = this.lait
        console.log("La position du lait est :", this.assets.lait.position);

        this.assets.levureChimique = this.levureChimique
        this.assets.fleurOranger = this.fleurOranger
        this.assets.sucre = this.sucre
        this.assets.beurre = this.beurre
        this.assets.farine = this.farine
        this.assets.oeuf = this.oeuf
        // gsap.to(toileMesh.position, {x: 2, duration: 1, delay: 5})
        // console.log(toileMesh)
        this.scene.add(this.gltf.scene);
        console.log(this.gltf.animations)
        this.mix = this.gltf.animations[0]; 
        this.anim.mix = this.mix

        this.trash = this.gltf.scene.children.find((mesh) => mesh.name === "trash");
        this.assets.trash = this.trash

        this.termometre = this.gltf.scene.getObjectByName("termometre");
        this.assets.termometre = this.termometre
        this.minuteur = this.gltf.scene.getObjectByName("minuteur");
        this.assets.minuteur = this.minuteur

        this.peindre1 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre1");
        this.peindrePartie.peindre1 = this.peindre1
        this.peindre2 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre2");
        this.peindrePartie.peindre2 = this.peindre2
        this.peindre3 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre3");
        this.peindrePartie.peindre3 = this.peindre3
        this.peindre4 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre4");
        this.peindrePartie.peindre4 = this.peindre4
        this.peindre5 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre5");
        this.peindrePartie.peindre5 = this.peindre5
        this.peindre6 = this.gltf.scene.children.find((mesh) => mesh.name === "peindre6");
        this.peindrePartie.peindre6 = this.peindre6
        console.log("les parties de peinture sont :", this.peindrePartie);
        // this.peindre1.material.color.set("#000000");
    }

    createHelpers() {
        const gridHelper = new THREE.GridHelper(10, 20);
        const axesHelper = new THREE.AxesHelper(5)
        gridHelper.position.y = -0.5;
        this.scene.add(gridHelper, axesHelper);
    }

}

new Application()