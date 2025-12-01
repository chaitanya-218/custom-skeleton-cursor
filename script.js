let body = document.body;
let image = document.querySelector('img');

document.body.addEventListener('mousemove', function(dets) {
    image.style.left = dets.x + 'px';
    image.style.top = dets.y + 'px';
});