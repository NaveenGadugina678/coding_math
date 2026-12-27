window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      brake = vector.create(0, 0),
      ship = particle.create(width / 2, height / 2, 0, 0),
      thrust = vector.create(0, 0),
      angle = 0,
      turningRight = false,
      turningLeft = false,
      thrusting = false;
  
  update();

  document.addEventListener("keydown", function(event) {
    switch(event.keyCode) {
      case 87: // up
        thrusting = true;
        break;
      case 65: // left
        turningLeft = true;
        break;
      case 68: // right
        turningRight = true;
        break;
      case 32:
        if (ship.velocity.getLength() != 0) {
          brake.setAngle(ship.velocity.getAngle() + Math.PI);
          brake.setLength(0.15 * ship.velocity.getLength());
          ship.velocity.addTo(brake);
        }
        break;
      default:
        break;
    }
  });

  document.addEventListener("keyup", function(event) {
    switch(event.keyCode) {
      case 87: // up
        thrusting = false;
        break;
      case 65: // left
        turningLeft = false;
        break;
      case 68: // right
        turningRight = false;
        break;
      default:
        break;
    }
  });

  function update() {
    context.clearRect(0, 0, width, height);

    context.font = "20px 'Press Start 2P'";
    context.fillStyle = "royalblue";
    context.textAlign = "center";
    context.fillText("SAIL YOUR SHIP!", width / 2, 40);

    if (turningLeft) {
      angle -= 0.05;
    }

    if (turningRight) {
      angle += 0.05;
    }   
    
    thrust.setAngle(angle);

    if (thrusting) {
      thrust.setLength(0.1);
    }
    else {
      thrust.setLength(0);
    }

    ship.accelerate(thrust);
    ship.update();

    context.save();
    context.translate(ship.position.getX(), ship.position.getY());
    context.rotate(angle);

    context.beginPath();
    context.moveTo(10, 0);
    context.lineTo(-10, -7);
    context.lineTo(-10, 7);
    context.lineTo(10, 0);
    
    context.strokeStyle = "rgba(255, 10, 0, 1)";
    context.fillStyle = "rgba(255, 10, 0, 1)";

    if (thrusting) {
      context.moveTo(-10, -6.8);
      context.lineTo(-16, -6.8);
      context.moveTo(-10, 6.8);
      context.lineTo(-16, 6.8);
      context.moveTo(-10, 0);
      context.lineTo(-20, 0);
      context.moveTo(6, 5);
      context.lineTo(-14, 12);
      context.moveTo(6, -5);
      context.lineTo(-14, -12);
      context.strokeStyle = "rgba(0, 10, 255, 1)";
    }
    context.stroke();
    context.fill();

    context.restore();

    if (ship.position.getX() - 10 > width) {
      ship.position.setX(0);
    }
    if (ship.position.getX() + 10 < 0) {
      ship.position.setX(width);
    }
    if (ship.position.getY() - 10 > height) {
      ship.position.setY(0);
    }
    if (ship.position.getY() + 10 < 0) {
      ship.position.setY(height);
    }

    requestAnimationFrame(update);
  }
};
