import * as THREE from "three";

export class SelectBottle {
    constructor(camera, assets) {
        this.camera = camera;
        this.bottles = [
            assets.farine,
            assets.oeuf,
            assets.beurre,
            assets.sucre,
            assets.fleurOranger,
            assets.levureChimique,
            assets.lait,
        ];
        this.tableReference = assets.lait;
        this.canvas = document.querySelector('canvas');

        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.isActive = false;
        this.selectedBottle = null;
        this.outline = null;

        this.canvas.addEventListener('click', (event) => {
            if (this.isActive === false) return;
            
            // récupérer les coordonnées du clic de la souris par rapport au canvas
            const bounds = this.canvas.getBoundingClientRect();
            this.pointer.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
            this.pointer.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
            this.raycaster.setFromCamera(this.pointer, this.camera);
            console.log(this.raycaster);
            const bottlesOnTable = this.bottles.filter((bottle) => this.isOnTable(bottle));
            const hit = this.raycaster.intersectObjects(bottlesOnTable, false)[0];
            this.setSelectBottle(hit ? hit.object : null);
        });
    }

    isOnTable(bottle) {
        return Math.abs(bottle.position.y - this.tableReference.position.y) < 0.15;
        // return bottle.position.y === this.tableReference.position.y;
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
}
