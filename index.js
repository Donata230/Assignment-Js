//BMI SOLUTION
function calculateBMI(weight, height) {
  let bmi = weight / (height * height);
  let category;
  
  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    category = "Normal weight";
  } else if (bmi >= 25 && bmi <= 29.9) {
    category = "Overweight";
  } else {
    category = "Obese";
  }
  
  return category;
}

console.log(calculateBMI(70, 1.75));

//CheckSeason Solution
function checkSeason(month) {
  month = month.toLowerCase();

  if (month === "september" || month === "october" || month === "november") {
    return "Autumn";
  } else if (month === "december" || month === "january" || month === "february") {
    return "Winter";
  } else if (month === "march" || month === "april" || month === "may") {
    return "Spring";
  } else if (month === "june" || month === "july" || month === "august") {
    return "Summer";
  } else {
    return "Invalid month";
  }
}

console.log(checkSeason("January"));


//Math.max Solution
// With Math.max
function findMax(a, b, c) {
  return Math.max(a, b, c);
}

console.log(findMax(0, 10, 5));
console.log(findMax(0, -10, -2));


// Without Math.max
function findMaxWithoutMath(a, b, c) {
  let max = a;
  
  if (b > max) {
    max = b;
  }
  if (c > max) {
    max = c;
  }
  return max;
}

console.log(findMaxWithoutMath(0, 10, 5));
console.log(findMaxWithoutMath(0, -10, -2));


//printArray Solution
function printArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

printArray([1, 2, 3, 4]);
