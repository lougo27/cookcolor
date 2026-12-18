// Ce fichier contient le code pour gérer le préchargement des ressources de l'application. Il est utilisé pour afficher une barre de progression pendant le chargement des modèles 3D et des textures.
// importation de la bibliothèque Three.js pour gérer le chargement des ressources.
import * as THREE from "three";
// Exportation de la classe MenuPreLoader pour être utilisée dans d'autres modules.
export class MenuPreLoader {
    constructor() {
        this.loadingBar = document.querySelector('.loader__contain__items__loadingBar__P'); // Sélectionne l'élément HTML représentant la barre de progression.
        this.loaderScreen= document.querySelector('.loader__P'); // Sélectionne l'élément HTML représentant l'écran de chargement.
        this.textContent = document.querySelector('.loader__contain__items__p__P'); // Sélectionne l'élément HTML représentant le texte de progression.
        this.loadingManager = new THREE.LoadingManager(); // Crée un gestionnaire de chargement pour suivre l'état du chargement des ressources.
        
        this.loadingManager.onProgress = (url, itemsLoaded, itemsTotal) => { // Définit une fonction de rappel pour suivre la progression du chargement.
            const progressRatio = itemsLoaded / itemsTotal;
            this.loadingBar.style.transform= `scaleX(${(progressRatio)})`; 
            this.textContent.textContent = `${Math.round(progressRatio * 100)}%`; 
            // Met à jour le texte de progression avec le pourcentage de ressources chargées.
            // Met à jour la position de la barre de progression en fonction du ratio de progression.
        };
        this.loadingManager.onLoad = () => {
            this.loadingBar.style.transform = 'scaleX(1)'; // Lorsque le chargement est terminé, la barre de progression est remplie à 100%.
            setTimeout(() => {
                this.loaderScreen.style.display = 'none'; // Après un délai de 500 ms, l'écran de chargement est masqué pour révéler la scène 3D.
            }, 500);
        };
    }
}