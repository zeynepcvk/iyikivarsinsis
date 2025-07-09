
const photos = document.querySelectorAll('.photo');

window.addEventListener('scroll', () => {
    photos.forEach(photo => {
        const rect = photo.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            photo.classList.add('show');
        }
    });
});
