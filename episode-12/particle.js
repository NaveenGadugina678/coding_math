var particle = {
  position: null,
  velocity: null,
  radius: null,
  friction: null,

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
    this.friction.setX(-.01 * this.velocity.getX());
    this.friction.setY(-.01 * this.velocity.getY());
    this.velocity.addTo(this.friction);
    this.position.addTo(this.velocity);
  },

  accelerate: function(accel) {
    this.velocity.addTo(accel);
  }
}
