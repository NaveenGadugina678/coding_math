window.onload = function() {
  var canvas = document.getElementById("canvas"),
      context = canvas.getContext("2d"),
      width = canvas.width = window.innerWidth,
      height = canvas.height = window.innerHeight,
      arrowX = width / 2,
      arrowY = height / 2,
      dx, dy,
      angle = 0;

  render();

  function render() {
    context.clearRect(0, 0, width, height);

    context.save();
    context.translate(arrowX, arrowY);
    context.rotate(angle);

    for (var i = 0 ; i < 5 ; ++i) {
      var A = {x:-20 + i * 50, y:0}, B = {x:20 + i * 50, y:0}, C = {x:10 + i * 50, y:10}, D = {x:10 + i * 50, y:-10};
      context.beginPath();
      context.moveTo(B.x, B.y);
      context.lineTo(A.x, A.y);
      context.moveTo(B.x, B.y);
      context.lineTo(C.x, C.y);
      context.moveTo(B.x, B.y);
      context.lineTo(D.x, D.y);
      context.strokeStyle = "rgba(183, 239, 23, 1)";
      context.stroke();
    }

    context.restore();
    requestAnimationFrame(render);
  }

  document.body.addEventListener("mousemove", function(event) {
    dx = event.clientX - arrowX;
    dy = event.clientY - arrowY;
    angle = Math.atan2(dy, dx);
  });
};
