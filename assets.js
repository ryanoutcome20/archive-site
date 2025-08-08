document.addEventListener('DOMContentLoaded', function() {
    var canvas = {
        target: 'confetti',
        max: 85,
        size: 2,
        props: ['square', 'triangle', 'line'],
        colors: [[80,80,80]],
        clock: 16
    };
    
    var gen = new ConfettiGenerator(canvas);
    gen.render();
})