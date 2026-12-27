window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      particles = [];

  for (var i = 0 ; i < 200 ; ++i) {
    particles.push(particle.create(width / 2, height / 2, Math.random() * 3, Math.PI * Math.random() * 2));
  }

  update();

  function update() {
    context.clearRect(0, 0, width, height);

    for (var i = 0 ; i < 200 ; ++i) {
      particles[i].update();
      context.beginPath();
      context.arc(particles[i].position.getX(), particles[i].position.getY(), 5, 0, Math.PI * 2, false);
      context.fillStyle = "rgba(" + Math.random() * 255 + ", " + Math.random() * 255 + ", " + Math.random() * 255 + ", 1)";
      context.fill();
    }

    requestAnimationFrame(update);
  }
};
