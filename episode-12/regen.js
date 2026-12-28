// Regenerating the particles which are off the screen.

window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext(),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      particles = [];

  for (var i = 0 ; i < 100 ; ++i) {
    particles.push(particle.create(width / 2, height, Math.random() * 3 + 2, Math.random() * 10 + 5, -Math.PI / 2 + (Math.random() * 0.2 - 0.1)));
  }

  update();

  function update() {

  }
};
