import * as THREE from 'three';

export class RaycasterManager {
    constructor(camera, furnitureList) {
        this.camera = camera;
        this.furnitureList = furnitureList;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
    }

    checkIntersection(event) {
        // Calculate mouse position in normalized device coordinates
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Update the raycaster
        this.raycaster.setFromCamera(this.mouse, this.camera);

        // Calculate objects intersecting the picking ray
        const intersects = this.raycaster.intersectObjects(this.furnitureList, true);

        if (intersects.length > 0) {
            // Return the top-level furniture group
            let object = intersects[0].object;
            while (object.parent && !this.furnitureList.includes(object)) {
                object = object.parent;
            }
            return object;
        }

        return null;
    }
}
