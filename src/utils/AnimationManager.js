import gsap from 'gsap';

export class AnimationManager {
    constructor() {
        this.defaultDuration = 0.5;
    }

    animateAdd(object) {
        // Start small and scale up with bounce
        // IMPORTANT: Don't use 0, use 0.01 to avoid GSAP issues
        object.scale.set(0.01, 0.01, 0.01);

        gsap.to(object.scale, {
            x: 1,
            y: 1,
            z: 1,
            duration: this.defaultDuration,
            ease: 'back.out(1.7)',
            onStart: () => {
                // Ensure object is visible
                object.visible = true;
            }
        });
    }

    animateRemove(object, onComplete) {
        // Fade out and scale down
        gsap.to(object.scale, {
            x: 0,
            y: 0,
            z: 0,
            duration: this.defaultDuration,
            ease: 'back.in(1.7)',
            onComplete: onComplete,
        });
    }

    animateColorChange(object, color) {
        // Smooth color transition for all meshes in the group
        object.traverse((child) => {
            if (child.isMesh) {
                // Parse hex color
                const newColor = parseInt(color.replace('#', '0x'));
                const r = ((newColor >> 16) & 255) / 255;
                const g = ((newColor >> 8) & 255) / 255;
                const b = (newColor & 255) / 255;

                // Use GSAP if available, otherwise direct assignment
                if (typeof gsap !== 'undefined') {
                    gsap.to(child.material.color, {
                        r: r,
                        g: g,
                        b: b,
                        duration: this.defaultDuration,
                        ease: 'power2.inOut',
                    });
                } else {
                    // Direct color change without animation
                    child.material.color.setRGB(r, g, b);
                    console.log(`Color changed to ${color} (no animation - GSAP not loaded)`);
                }
            }
        });
    }
}
