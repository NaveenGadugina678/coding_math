window.onload = function () {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight;

  var xAngle = 0,
      yAngle = 1,
      xSpeed = 0.02,
      ySpeed = 0.05,
      r = 20,
      xR = 300,
      yR = 200,
      centerX = width / 2,
      centerY = height / 2;

  var arrowX = width / 2,
      arrowY = height / 2,
      dx, dy,
      angle = 0;

  render();

  function render() {
    var A = {x:-20, y:0}, B = {x:20, y:0}, C = {x:10, y:10}, D = {x:10, y:-10};
    var x = Math.cos(xAngle) * xR,
        y = Math.sin(yAngle) * yR;
    
    context.fillStyle = "rgba(0, 100, 250, 1)"
    context.clearRect(0, 0, width, height);

    context.save();
    context.translate(arrowX, arrowY);
    context.rotate(angle);

    context.beginPath();
    context.moveTo(x + B.x, y + B.y);
    context.lineTo(x + A.x, y + A.y);
    context.moveTo(x + B.x, y + B.y);
    context.lineTo(x + C.x, y + C.y);
    context.moveTo(x + B.x, y + B.y);
    context.lineTo(x + D.x, y + D.y);
    context.stroke();

    context.restore();

    // shadow
    context.shadowColor = "rgba(0, 100, 250, 0.7)";
    context.shadowBlur = 10;
    context.shadowOffsetX = 10;
    context.shadowOffsetY = 10;
    context.strokeStyle = "rgba(0, 100, 250, 1)";
    context.lineWidth = 2;
    context.stroke();
    context.fill();

    xAngle += xSpeed;
    yAngle += ySpeed;

    requestAnimationFrame(render);
  }

  document.body.addEventListener("mousemove", function(event) {
    dx = event.clientX - arrowX;
    dy = event.clientY - arrowY;
    angle = Math.atan2(dy, dx);
  });

};
