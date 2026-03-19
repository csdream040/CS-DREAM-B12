// script.js

// Interactive Dropdown Menu Implementation
const dropdowns = document.querySelectorAll('.dropdown');

dropdowns.forEach(dropdown => {
    const button = dropdown.querySelector('.dropdown-button');
    const menu = dropdown.querySelector('.dropdown-menu');

    button.addEventListener('click', () => {
        // Toggle menu visibility with smooth animation
        menu.classList.toggle('show');
    });

    // Close the menu if clicking outside
    window.addEventListener('click', (event) => {
        if (!dropdown.contains(event.target)) {
            menu.classList.remove('show');
        }
    });
});

// Smooth Animations using CSS transitions
const styles = document.createElement('style');
styles.innerHTML = `.dropdown-menu { 
    transition: max-height 0.3s ease; 
    overflow: hidden; 
}
.dropdown-menu.show {
    max-height: 300px; 
}`;
document.head.appendChild(styles);

// Additional dynamic functionality can be added here
console.log('Dropdown menus initialized');