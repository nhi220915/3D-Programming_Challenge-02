import * as THREE from 'three';

export class DragControls {
    constructor(camera, canvas, furnitureList, orbitControls) {
        this.camera = camera;
        this.canvas = canvas;
        this.furnitureList = furnitureList;
        this.orbitControls = orbitControls;

        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        this.intersection = new THREE.Vector3();

        this.selectedObject = null;
        this.offset = new THREE.Vector3();
        this.isDragging = false;

        this.enabled = false;
    }

    enable() {
        this.canvas.addEventListener('mousedown', this.onMouseDown.bind(this));
        this.canvas.addEventListener('mousemove', this.onMouseMove.bind(this));
        this.canvas.addEventListener('mouseup', this.onMouseUp.bind(this));
        this.enabled = true;
    }

    disable() {
        this.canvas.removeEventListener('mousedown', this.onMouseDown.bind(this));
        this.canvas.removeEventListener('mousemove', this.onMouseMove.bind(this));
        this.canvas.removeEventListener('mouseup', this.onMouseUp.bind(this));
        this.enabled = false;
    }

    onMouseDown(event) {
        if (!this.enabled) return;

        this.updateMouse(event);
        this.raycaster.setFromCamera(this.mouse, this.camera);

        const intersects = this.raycaster.intersectObjects(this.furnitureList, true);

        if (intersects.length > 0) {
            // Disable orbit controls while dragging
            this.orbitControls.enabled = false;

            // Find the top-level furniture group
            let object = intersects[0].object;
            while (object.parent && !this.furnitureList.includes(object)) {
                object = object.parent;
            }

            this.selectedObject = object;

            // Calculate offset
            this.raycaster.ray.intersectPlane(this.plane, this.intersection);
            this.offset.copy(this.intersection).sub(this.selectedObject.position);

            this.isDragging = true;
            this.canvas.style.cursor = 'grabbing';
        }
    }

    onMouseMove(event) {
        if (!this.enabled || !this.isDragging || !this.selectedObject) return;

        this.updateMouse(event);
        this.raycaster.setFromCamera(this.mouse, this.camera);

        if (this.raycaster.ray.intersectPlane(this.plane, this.intersection)) {
            const newPosition = this.intersection.sub(this.offset);

            // Keep furniture within room bounds (-9 to 9 for 20x20 room)
            newPosition.x = Math.max(-9, Math.min(9, newPosition.x));
            newPosition.z = Math.max(-9, Math.min(9, newPosition.z));
            newPosition.y = 0;

            this.selectedObject.position.copy(newPosition);
        }
    }

    onMouseUp() {
        if (!this.enabled) return;

        this.isDragging = false;
        this.selectedObject = null;
        this.orbitControls.enabled = true;
        this.canvas.style.cursor = 'grab';
    }

    updateMouse(event) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    }
}
