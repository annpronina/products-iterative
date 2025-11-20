import './bootstrap';

console.log("JS veiksmīgi ielādēts!");
document.addEventListener('DOMContentLoaded', () => {
    const testDiv = document.createElement('div');
    testDiv.textContent = "JS strādā!";
    testDiv.style.fontWeight = "bold";
    document.body.appendChild(testDiv);
});
