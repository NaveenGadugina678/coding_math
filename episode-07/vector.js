var vector = {
  _x:1,
  _y:0,

  create: function(x, y) {
    var vec = Object.create(this);
    vec.setX(x);
    vec.setY(y);
    return vec;
  },

  setX: function(value) {
    this._x = value;
  },

  getX: function() {
    return this._x;
  },

  setY: function(value) {
    this._y = value;
  },

  getY: function() {
    return this._y;
  },

  setAngle: function(angle) {
    var length = this.getLength();
    this._x = Math.cos(angle) * length;
    this._y = Math.sin(angle) * length;
  },

  getAngle: function() {
    return Math.atan2(this._y, this._x);
  },

  setLength: function(angle) {
    var angle = this.getAngle();
    this._x = Math.cos(angle) * length;
    this._y = Math.sin(angle) * length;
  },

  getLength: function() {
    return Math.sqrt(this._y * this._y + this._x * this._x);
  },

  add: function(v2) {
    return vector.create(this._x + v2.x, this._y + v2.y);
  },

  subtract: function(v2) {
    return vector.create(this._x - v2.x, this._y - v2.y);
  },

  scalar_mul: function(val) {
    return vector.create(this._x * val, this._y * val);
  },

  addTo: function(v2) {
    this._x += v2.x;
    this._y += v2.y;
  },

  subtractFrom: function(v2) {
    this._x -= v2.x;
    this._y -= v2.y;
  },

  multiplyBy(val): function(val) {
    this._x *= val;
    this._y *= val;
  }
};
