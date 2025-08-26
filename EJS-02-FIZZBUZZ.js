FIZZ BUZZ

//Fizz BUZZ

for (let number = 1; number <= 100; number = number + 1) {
  // Print all numbers 1 -  100
  // If the number is divisible by both 3 and 5 write fizzbuzz
  if ((number % 3 == 0) && (number % 5 == 0) ) {
    console.log("Fizzbuzz")
  }

  // If the number is divisible by 3, print "Fizz" instead.
  if (number % 3 == 0) {
    console.log("Fizz");
  }

  // If the number is divisible by 3, print "Fizz" instead.
  if (number % 5 == 0) {
    console.log("Buzz");
  }

  // Otherwise print the number
  else {
    console.log(number);
  }

}