setTimeout(() => {
    document.getElementById('loading').classList.add('hidden');
}, 2000);

const navItems = document.querySelectorAll('.nav-item');
const sideMenus = document.querySelectorAll('.side-menu');
const contentPanels = document.querySelectorAll('.content-panel');
const camera = document.getElementById('camera');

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