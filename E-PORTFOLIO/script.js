const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Optional: add to a script.js or inside <script> at bottom of journal.html
// Smooth toggle on mobile (touch devices don't have hover)
document.querySelectorAll('.journal-entry').forEach(entry => {
    entry.addEventListener('click', () => {
        entry.classList.toggle('expanded');
    });
});



