if (document.querySelector('form')) {
    document.querySelector('form').addEventListener('submit', function(e) {
        e.preventDefault();
    });
}
    
const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.querySelector('input[name="email"]').value;
        const updated = document.querySelector('input[name="updated"]').checked;
        window.location.href = "/opdracht/startups.html?email=" + encodeURIComponent(email) + "&updated=" + updated;
    });
}
