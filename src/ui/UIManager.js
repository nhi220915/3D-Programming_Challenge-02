export class UIManager {
    constructor(callbacks) {
        this.callbacks = callbacks;
        this.initializeUI();
    }

    initializeUI() {
        // Furniture buttons
        document.getElementById('add-sofa').addEventListener('click', () => {
            this.callbacks.onAddSofa();
        });

        document.getElementById('add-table').addEventListener('click', () => {
            this.callbacks.onAddTable();
        });

        document.getElementById('add-chair').addEventListener('click', () => {
            this.callbacks.onAddChair();
        });

        document.getElementById('remove-selected').addEventListener('click', () => {
            this.callbacks.onRemove();
        });

        // Color picker
        document.getElementById('color-picker').addEventListener('input', (e) => {
            this.callbacks.onColorChange(e.target.value);
        });

        // Reset button
        document.getElementById('reset-room').addEventListener('click', () => {
            this.callbacks.onReset();
        });

        console.log('✅ UI Manager initialized');
    }

    updateInfo(text) {
        const infoElement = document.getElementById('selected-info');
        if (infoElement) {
            infoElement.textContent = text;
        }
    }
}
