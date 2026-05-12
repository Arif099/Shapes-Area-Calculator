// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const geometry = require('./geometry');

const calculateArea = () => {
  const shape = prompt('Choose a shape (rectangle, circle, triangle): ');

  let area;
  if (shape.toLowerCase() === 'rectangle') {
    const length = parseInt(prompt('Enter the length: '));
    const width = parseInt(prompt('Enter the width: '));

    if (isNaN(length) || isNaN(width)) {
      return 'Please enter valid numbers for length and width.';
    }

    area = geometry.rectangleArea(length, width);
    return `The area of a rectangle with length of ${length} and width of ${width} is ${area}.`;
  }
  if (shape.toLowerCase() === 'circle') {
    const radius = parseInt(prompt('Enter the radius: '));

    if (isNaN(radius)) {
      return 'Please enter a valid number for radius.';
    }

    area = geometry.circleArea(radius);
    return `The area of a circle with radius of ${radius} is ${area}.`;
  }
  if (shape.toLowerCase() === 'triangle') {
    const base = parseInt(prompt('Enter the base: '));
    const height = parseInt(prompt('Enter the height: '));

    if (isNaN(base) || isNaN(height)) {
      return 'Please enter valid numbers for base and height.';
    }

    area = geometry.triangleArea(base, height);
    return `The area of a triangle with base of ${base} and width of ${height} is ${area}.`;
  } else {
    return 'Invalid shape selected.';
  }
};

console.log(calculateArea());
