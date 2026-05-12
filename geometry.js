function rectangleArea(length, width) {
  return length * width;
}

function circleArea(radius) {
  return Math.PI * radius * radius;
}

function triangleArea(base, height) {
  return 0.5 * base * height;
}

module.exports = {rectangleArea, circleArea,triangleArea};