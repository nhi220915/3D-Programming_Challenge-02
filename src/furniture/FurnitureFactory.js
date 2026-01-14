import * as THREE from 'three';

export class FurnitureFactory {
    constructor(scene) {
        this.scene = scene;
        this.furnitureCount = 0;
    }

    // ==================== SOFA VARIANTS ====================

    createSofa(variant = 'standard') {
        const sofa = new THREE.Group();
        sofa.name = `sofa-${++this.furnitureCount}`;
        sofa.userData.type = 'Sofa';
        sofa.userData.variant = variant;

        const sofaMaterial = new THREE.MeshStandardMaterial({
            color: 0x8B4513,
            roughness: 0.7,
            metalness: 0.1,
        });

        if (variant === 'standard') {
            this._createStandardSofa(sofa, sofaMaterial);
        } else if (variant === 'loveseat') {
            this._createLoveseat(sofa, sofaMaterial);
        } else if (variant === 'corner') {
            this._createCornerSofa(sofa, sofaMaterial);
        }

        sofa.position.set(0, 0, 0);
        this.scene.add(sofa);
        console.log(`✅ Created ${sofa.name} (${variant})`);
        return sofa;
    }

    _createStandardSofa(sofa, material) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 1.5), material);
        seat.position.y = 0.5;
        seat.castShadow = true;
        seat.receiveShadow = true;
        sofa.add(seat);

        const backrest = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 0.3), material);
        backrest.position.set(0, 1.2, -0.6);
        backrest.castShadow = true;
        sofa.add(backrest);

        const leftArmrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.8, 1.5), material);
        leftArmrest.position.set(-1.35, 0.7, 0);
        leftArmrest.castShadow = true;
        sofa.add(leftArmrest);

        const rightArmrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.8, 1.5), material);
        rightArmrest.position.set(1.35, 0.7, 0);
        rightArmrest.castShadow = true;
        sofa.add(rightArmrest);
    }

    _createLoveseat(sofa, material) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 1.5), material);
        seat.position.y = 0.5;
        seat.castShadow = true;
        sofa.add(seat);

        const backrest = new THREE.Mesh(new THREE.BoxGeometry(2, 1.5, 0.3), material);
        backrest.position.set(0, 1.2, -0.6);
        backrest.castShadow = true;
        sofa.add(backrest);

        const leftArmrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.8, 1.5), material);
        leftArmrest.position.set(-0.85, 0.7, 0);
        leftArmrest.castShadow = true;
        sofa.add(leftArmrest);

        const rightArmrest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.8, 1.5), material);
        rightArmrest.position.set(0.85, 0.7, 0);
        rightArmrest.castShadow = true;
        sofa.add(rightArmrest);
    }

    _createCornerSofa(sofa, material) {
        const mainSeat = new THREE.Mesh(new THREE.BoxGeometry(3, 0.5, 1.5), material);
        mainSeat.position.set(0.75, 0.5, 0);
        mainSeat.castShadow = true;
        sofa.add(mainSeat);

        const cornerSeat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.5, 3), material);
        cornerSeat.position.set(-0.75, 0.5, -0.75);
        cornerSeat.castShadow = true;
        sofa.add(cornerSeat);

        const backrest1 = new THREE.Mesh(new THREE.BoxGeometry(3, 1.5, 0.3), material);
        backrest1.position.set(0.75, 1.2, -0.6);
        backrest1.castShadow = true;
        sofa.add(backrest1);

        const backrest2 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.5, 3), material);
        backrest2.position.set(-1.35, 1.2, -0.75);
        backrest2.castShadow = true;
        sofa.add(backrest2);
    }

    // ==================== TABLE VARIANTS ====================

    createTable(variant = 'coffee') {
        const table = new THREE.Group();
        table.name = `table-${++this.furnitureCount}`;
        table.userData.type = 'Bàn';
        table.userData.variant = variant;

        const tableMaterial = new THREE.MeshStandardMaterial({
            color: 0x654321,
            roughness: 0.6,
            metalness: 0.2,
        });

        if (variant === 'coffee') {
            this._createCoffeeTable(table, tableMaterial);
        } else if (variant === 'dining') {
            this._createDiningTable(table, tableMaterial);
        } else if (variant === 'side') {
            this._createSideTable(table, tableMaterial);
        }

        table.position.set(-3, 0, 2);
        this.scene.add(table);
        console.log(`✅ Created ${table.name} (${variant})`);
        return table;
    }

    _createCoffeeTable(table, material) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(2, 0.1, 1.2), material);
        top.position.y = 0.5;
        top.castShadow = true;
        table.add(top);

        const legPositions = [[-0.85, 0.25, -0.5], [0.85, 0.25, -0.5], [-0.85, 0.25, 0.5], [0.85, 0.25, 0.5]];
        legPositions.forEach(pos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), material);
            leg.position.set(...pos);
            leg.castShadow = true;
            table.add(leg);
        });
    }

    _createDiningTable(table, material) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(3, 0.15, 1.5), material);
        top.position.y = 1.5;
        top.castShadow = true;
        table.add(top);

        const legPositions = [[-1.3, 0.75, -0.6], [1.3, 0.75, -0.6], [-1.3, 0.75, 0.6], [1.3, 0.75, 0.6]];
        legPositions.forEach(pos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 8), material);
            leg.position.set(...pos);
            leg.castShadow = true;
            table.add(leg);
        });
    }

    _createSideTable(table, material) {
        const top = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.8), material);
        top.position.y = 0.7;
        top.castShadow = true;
        table.add(top);

        const legPositions = [[-0.3, 0.35, -0.3], [0.3, 0.35, -0.3], [-0.3, 0.35, 0.3], [0.3, 0.35, 0.3]];
        legPositions.forEach(pos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.7, 8), material);
            leg.position.set(...pos);
            leg.castShadow = true;
            table.add(leg);
        });
    }

    // ==================== CHAIR VARIANTS ====================

    createChair(variant = 'dining') {
        const chair = new THREE.Group();
        chair.name = `chair-${++this.furnitureCount}`;
        chair.userData.type = 'Ghế';
        chair.userData.variant = variant;

        const chairMaterial = new THREE.MeshStandardMaterial({
            color: 0xA0522D,
            roughness: 0.7,
            metalness: 0.1,
        });

        if (variant === 'dining') {
            this._createDiningChair(chair, chairMaterial);
        } else if (variant === 'armchair') {
            this._createArmchair(chair, chairMaterial);
        } else if (variant === 'stool') {
            this._createStool(chair, chairMaterial);
        }

        chair.position.set(3, 0, 2);
        this.scene.add(chair);
        console.log(`✅ Created ${chair.name} (${variant})`);
        return chair;
    }

    _createDiningChair(chair, material) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.8), material);
        seat.position.y = 0.5;
        seat.castShadow = true;
        chair.add(seat);

        const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.1), material);
        backrest.position.set(0, 0.9, -0.35);
        backrest.castShadow = true;
        chair.add(backrest);

        const legPositions = [[-0.3, 0.25, -0.3], [0.3, 0.25, -0.3], [-0.3, 0.25, 0.3], [0.3, 0.25, 0.3]];
        legPositions.forEach(pos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 8), material);
            leg.position.set(...pos);
            leg.castShadow = true;
            chair.add(leg);
        });
    }

    _createArmchair(chair, material) {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.4, 1.2), material);
        seat.position.y = 0.5;
        seat.castShadow = true;
        chair.add(seat);

        const backrest = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.3), material);
        backrest.position.set(0, 1, -0.45);
        backrest.castShadow = true;
        chair.add(backrest);

        const leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 1.2), material);
        leftArm.position.set(-0.5, 0.7, 0);
        leftArm.castShadow = true;
        chair.add(leftArm);

        const rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.6, 1.2), material);
        rightArm.position.set(0.5, 0.7, 0);
        rightArm.castShadow = true;
        chair.add(rightArm);
    }

    _createStool(chair, material) {
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.1, 16), material);
        seat.position.y = 0.6;
        seat.castShadow = true;
        chair.add(seat);

        const legPositions = [[-0.25, 0.3, -0.25], [0.25, 0.3, -0.25], [-0.25, 0.3, 0.25], [0.25, 0.3, 0.25]];
        legPositions.forEach(pos => {
            const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.6, 8), material);
            leg.position.set(...pos);
            leg.castShadow = true;
            chair.add(leg);
        });
    }
}
