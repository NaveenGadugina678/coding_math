// bouncing ball
window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      ball = particle.create(width / 2, height / 2, 10, Math.random() * 8 + 5, Math.PI * (Math.random() * 2 - 1));

  ball.friction = vector.create(0, 0);
  update();

  function update() {
    context.clearRect(0, 0, width, height);
    
    ball.update();

    context.beginPath();
    context.arc(ball.position.getX(), ball.position.getY(), ball.radius, 0, 2 * Math.PI, false);
    context.fillStyle = "royalblue";
    context.fill();

    if (ball.position.getX() + ball.radius > width) {
      ball.position.setX(width - ball.radius);
      ball.velocity.setX(ball.velocity.getX() * -1);
    }
    if (ball.position.getX() - ball.radius < 0) {
      ball.position.setX(ball.radius);
      ball.velocity.setX(ball.velocity.getX() * -1);
    }
    if (ball.position.getY() + ball.radius > height) {
      ball.position.setY(height - ball.radius);
      ball.velocity.setY(ball.velocity.getY() * -1);
    }
    if (ball.position.getY() - ball.radius < 0) {
      ball.position.setY(ball.radius);
      ball.velocity.setY(ball.velocity.getY() * -1);
    }
    requestAnimationFrame(update);
  }
};
