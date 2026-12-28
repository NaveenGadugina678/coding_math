// Regenerating the particles which are off the screen.

window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      particles = [],
      accel = [];

  for (var i = 0 ; i < 100 ; ++i) {
    particles.push(particle.create(width / 2, height, Math.random() * 3 + 2, Math.random() * 10 + 5, -Math.PI / 2 + (Math.random() * 0.2 - 0.1)));
    accel.push(vector.create(0, 0.1 * Math.random()));
  }

  update();

  function update() {
    context.clearRect(0, 0, width, height);
    
    for (var i = 0 ; i < 100 ; ++i) {
      var p = particles[i];
      p.accelerate(accel[i]);
      p.update();

      context.beginPath();
      context.arc(p.position.getX(), p.position.getY(), p.radius, 0, Math.PI * 2, false);
      context.fillStyle = "rgba(250, 100, 0, 1)";
      context.fill();

      if (p.position.getY() - p.radius > height) {
        p.position.setX(width / 2);
        p.position.setY(height);
        p.velocity.setLength(Math.random() * 3 + 2);
        p.velocity.setAngle(-Math.PI / 2 + (Math.random() * .2 - .1));
      }
    }
    requestAnimationFrame(update);
  }
};
