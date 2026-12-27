window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      particles = [],
      accel = [];

  for (var i = 0 ; i < 200 ; ++i) {
    particles.push(particle.create(width / 2, height, 10, -Math.PI * 0.92 * Math.random()));
    accel.push(vector.create(-0.1 * Math.random(), 0.2 * Math.random()));
  }

  update();

  function update() {
    context.clearRect(0, 0, width, height);
    context.shadowBlur = 10;
    context.arc(width / 2, height, 35, 0, Math.PI * 2, false);
    context.fillStyle = "rgba(255, 100, 0, 1)";
    context.fill();

    for (var i = 0 ; i < 200 ; ++i) {
      var p = particles[i];

      p.accelerate(accel[i]);
      p.update();

      context.beginPath();
      context.arc(p.position.getX(), p.position.getY(), 5 * Math.random(), 0, Math.PI * 2, false);
      // context.fillStyle= "rgba(" + Math.random() * 255 + "," + Math.random() * 255 + "," + Math.random() * 255 + ", 1)";
      context.fillStyle = "rgba(255, 215, 0, 1)";
      context.shadowColor = "rgba(255, 215, 0, 1)";
      context.shadowBlur = 20;
 
      context.fill();
    }

    requestAnimationFrame(update);
  }
};
