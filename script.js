window.AFRAME_INSPECTOR_CONFIG = { enabled: false };
setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
}, 2000);

const navItems = document.querySelectorAll('.nav-item');
const sideMenus = document.querySelectorAll('.side-menu');
const contentPanels = document.querySelectorAll('.content-panel');
const camera = document.getElementById('camera');



// Fix model rendering - make sure faces render from both sides
const character = document.getElementById('character');
character.addEventListener('model-loaded', () => {
    const mesh = character.getObject3D('mesh');
    if (mesh) {
        mesh.traverse((node) => {
            if (node.isMesh) {
                // Enable double-sided rendering
                node.material.side = 2; // THREE.DoubleSide
                // Disable depth write issues
                node.material.depthWrite = true;
                node.material.depthTest = true;
                // Force material update
                node.material.needsUpdate = true;
            }
        });
    }
});


navItems.forEach(item => {
    item.addEventListener('click', function() {
        const menuId = this.dataset.menu;
        const cameraPos = this.dataset.camera;
        const cameraRot = this.dataset.rotation;
        
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        
        sideMenus.forEach(menu => menu.classList.remove('active'));
        document.getElementById(`menu-${menuId}`).classList.add('active');
        
        contentPanels.forEach(panel => panel.classList.remove('active'));
        document.getElementById(`content-${menuId}`).classList.add('active');
        
        camera.setAttribute('animation__position', {
            property: 'position',
            to: cameraPos,
            dur: 1000,
            easing: 'easeInOutCubic'
        });
        
        camera.setAttribute('animation__rotation', {
            property: 'rotation',
            to: cameraRot,
            dur: 1000,
            easing: 'easeInOutCubic'
        });
    });
});