window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight;

  var centerX = width * 0.5,
      centerY = height * 0.5,
      offsetY = height * 0.4,
      offsetX = width * 0.4,
      speed = 0.02,
      baseAlpha = 1,
      offsetAlpha = 0.5,
      angle = 0;

  render();

  function render() {
    var y = centerY + Math.tan(angle) * offsetY;
    var x = centerX + Math.tan(angle) * offsetX;
    var alpha = baseAlpha - Math.sin(angle) * offsetAlpha;
    
    context.fillStyle = "rgba(0, 100, 250, " + alpha + ")";
    context.clearRect(0, 0, width, height);
    context.beginPath();
    context.arc(centerX, y, 50, 0, Math.PI * 2, false);
    context.arc(x, centerY, 50, 0, Math.PI * 2, false);

    context.fill();

    angle += speed;

    requestAnimationFrame(render);
  }
};
