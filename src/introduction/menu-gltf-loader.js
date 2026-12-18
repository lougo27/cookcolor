// Ceci est un module Javascript qui définit un chargeur GLTF pour une scène 3D en utilisant la bibliothèque Three.js.
// Il importe la classe GLTFLoader de Three.js et configure un chargeur pour charger un fichier GLB spécifique. 
// La classe Loader est exportée pour être utilisée dans d'autres modules.


// Importation de la classe GLTFLoader de Three.js pour permettre le chargement de modèles 3D au format GLTF/GLB.
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import * as THREE from 'three';
// Exportation de la classe Loader pour être utilisée dans d'autre Module.
// NB : Le modèle n'est pas tout de suite disponible car le chargement prend du temps.
export class Loader {
    constructor(scene, manager) { // Prend en paramètre la scène de l'application envoyée par main.js
        this.scene = scene; // Stockage de la scène dans la propriété scene de l'instance de Loader.
        this.loader = new GLTFLoader(manager); // Création d'une instance de GLTFLoader pour charger des modèles 3D au format GLTF/GLB.
        this.loader.load('glb_fichier/blender-S-proto.glb', (gltf) => { 
            this.gltf = gltf; // Stockage du modèle chargé dans la propriété gltf de l'instance de Loader.
            this.scene.add(this.gltf.scene); 
            // Ajout du modèle chargé à la scène en utilisant la méthode add fournie dans les paramètres.
        });
        
        
        this.loadHdri(manager); // Chargement d'une image HDR pour l'environnement de la scène.
        
    }
    
    async loadHdri(manager) {
        const loader = new HDRLoader();
        const envMap = await loader.loadAsync('hdri/studio_small_09_2k.hdr');
        console.log('HDRI loaded');
        envMap.mapping = THREE.EquirectangularReflectionMapping;
        this.scene.environment = envMap;
        this.scene.background = envMap;
        this.scene.environmentIntensity = 0.4;

    }
}
