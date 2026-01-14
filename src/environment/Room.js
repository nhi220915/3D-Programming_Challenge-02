import * as THREE from 'three';

export function createRoom(scene) {
    const room = new THREE.Group();
    room.name = 'room';

    // ==================== FLOOR ====================
    const floorGeometry = new THREE.PlaneGeometry(20, 20);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x8B7355,
        roughness: 0.8,
        metalness: 0.2,
    });

    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    room.add(floor);

    // Add grid helper (optional, for debugging)
    const gridHelper = new THREE.GridHelper(20, 20, 0x888888, 0x444444);
    gridHelper.position.y = 0.01;
    gridHelper.material.opacity = 0.2;
    gridHelper.material.transparent = true;
    room.add(gridHelper);

    // ==================== WALLS ====================
    const wallHeight = 5;
    const wallThickness = 0.2;
    const roomSize = 20;

    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xE8E4D9,
        roughness: 0.9,
        metalness: 0.1,
    });

    // Back wall
    const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(roomSize, wallHeight, wallThickness),
        wallMaterial
    );
    backWall.position.set(0, wallHeight / 2, -roomSize / 2);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    room.add(backWall);

    // Left wall
    const leftWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, wallHeight, roomSize),
        wallMaterial
    );
    leftWall.position.set(-roomSize / 2, wallHeight / 2, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    room.add(leftWall);

    // Right wall (partial - for open feel)
    const rightWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, wallHeight, roomSize * 0.6),
        wallMaterial
    );
    rightWall.position.set(roomSize / 2, wallHeight / 2, -roomSize * 0.2);
    rightWall.receiveShadow = true;
    rightWall.castShadow = true;
    room.add(rightWall);

    // ==================== CEILING ====================
    const ceilingGeometry = new THREE.PlaneGeometry(roomSize, roomSize);
    const ceilingMaterial = new THREE.MeshStandardMaterial({
        color: 0xFFFFFF,
        roughness: 0.7,
        side: THREE.DoubleSide,
    });

    const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = wallHeight;
    ceiling.receiveShadow = true;
    room.add(ceiling);

    // ==================== DECORATIVE ELEMENTS ====================
    // Window frame (decorative)
    const windowFrame = new THREE.Mesh(
        new THREE.BoxGeometry(3, 2.5, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x4A4A4A })
    );
    windowFrame.position.set(roomSize / 2 - 0.1, 2.5, 3);
    room.add(windowFrame);

    // Window glass
    const windowGlass = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 2.3, 0.05),
        new THREE.MeshStandardMaterial({
            color: 0x87CEEB,
            transparent: true,
            opacity: 0.3,
            roughness: 0.1,
            metalness: 0.9,
        })
    );
    windowGlass.position.set(roomSize / 2 - 0.15, 2.5, 3);
    room.add(windowGlass);

    scene.add(room);

    console.log('✅ Room environment created');
    return room;
}
