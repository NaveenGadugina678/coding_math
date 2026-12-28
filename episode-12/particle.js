var particle = {
  position: null,
  velocity: null,
  radius: null,

  create: function(x, y, rad, speed, direction) {
    var obj = Object.create(this);
    obj.position = vector.create(x, y);
    obj.velocity = vector.create(0, 0);
    obj.radius = rad;
    obj.velocity.setLength(speed);
    obj.velocity.setAngle(direction);
    return obj;
  },

  update: function() {
    this.position.addTo(this.velocity);
  },

  accelerate: function(accel) {
    this.velocity.addTo(accel);
  }
}
