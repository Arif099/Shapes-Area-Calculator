Challenge: Create a module called `geometry` that contains three functions `rectangleArea`, `circleArea`, and `triangleArea`. Each function should take the necessary dimensions as parameters and return the calculated area. In a separate file, use the `prompt()` function to ask the user to select a shape (rectangle, circle, or triangle) and then ask for the necessary dimensions. After receiving the dimensions, the program should calculate the area of the shape using the functions from the `geometry` module and display it using template literals.

Instructions:
1. Create a new JavaScript file called `geometry.js`.
2. Inside the `geometry.js` file, create a function called `rectangleArea` that takes two parameters: `length` and `width`. Calculate and return the area of the rectangle.
3. Create a function called `circleArea` that takes one parameter: `radius`. Calculate and return the area of the circle.
4. Create a function called `triangleArea` that takes two parameters: `base` and `height`. Calculate and return the area of the triangle.
5. Export all three functions using the `module.exports` syntax.
6. In another JavaScript file called `index.js`, import the functions from the `geometry` module.
7. Use the `prompt()` function to ask the user to select a shape (rectangle, circle, or triangle).
8. Depending on the user's choice, use the `prompt()` function again to ask for the necessary dimensions.
9. Call the appropriate function from the `geometry` module, passing the user's inputs to it.
10. Use a template literal to display the calculated area in a descriptive message using `console.log()`.

Example of user input and output:

```
Choose a shape (rectangle, circle, or triangle): > rectangle
Enter the length: > 4
Enter the width: > 5
The area of the rectangle with length 4 and width 5 is 20.
```