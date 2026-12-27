/*
  Toggling Practice Page
*/

const explanations = {
  cubicRootABC_explanation: '\\(\\text{For a cubic formula } ax^3 + bx^2 + cx + d\\text{ with roots P, Q, and R, [P + Q][Q + R][P + R] is equal to }\\frac{ad - bc}{a^2}\\text{.}\\)',
  doubleIntegralAddSubtract_explanation: '\\(\\text{If the lower limit of each integral is a and c respectively and the upper limit is b and d, then the answer is }\\frac{(b-a)*(d-c)*(a + b + c + d)}{2} \\text{ if you are adding or }\\frac{(b-a)*(d-c)*(c + d - a - b)}{2}\\text{if you are subtracting.}\\)',
  determinant3x3_explanation: 'Go to this <a href="https://www.geeksforgeeks.org/engineering-mathematics/trick-to-calculate-determinant-of-a-3x3-matrix/" target="_blank">website</a>.',
};

function togglePracticePage(functionName, title, explanationName) {
  togglePage('practice-individual-page');
  document.getElementById('practice-title').innerHTML = title;
  document.getElementById('practice-title').setAttribute('data-question', functionName);
  explanations.explanationName;

  if (explanationName in explanations) {
    document.getElementById('question-explanation').style.display = 'inline';
    document.getElementById('question-explanation').innerHTML = explanations[explanationName];
    MathJax.typeset();
  } else {
    document.getElementById('question-explanation').style.display = 'none';
  }
}



/*
  Practice Maker
*/

let timerStartTime = null;
function getCurrentTime() {
  return typeof performance !== 'undefined' ? performance.now() : Date.now();
}

function startTimer() {
  timerStartTime = getCurrentTime();
}

function stopTimer() {
  if (timerStartTime === null) {
    return '0.00';
  }
  const elapsedSeconds = (getCurrentTime() - timerStartTime) / 1000;
  timerStartTime = null;
  return elapsedSeconds.toFixed(2);
}

let practiceInterval = null;
let practiceAnswerListener = null;

function practiceMaker(practiceName) {
  const problemContainer = document.getElementById('practice-problem-container');
  const startBtn = document.getElementById('practice-start-button');
  const userInput = document.getElementById('practice-input');
  const timer = document.getElementById('practice-timer');

  if (startBtn.textContent !== 'Stop') {
    if (practiceInterval) {
      clearInterval(practiceInterval);
      practiceInterval = null;
    }
    if (practiceAnswerListener) {
      userInput.removeEventListener('input', practiceAnswerListener);
      practiceAnswerListener = null;
    }
    stopTimer();
    problemContainer.innerHTML = '';
    userInput.value = '';
    return;
  }

  if (practiceInterval) {
    clearInterval(practiceInterval);
    practiceInterval = null;
  }
  if (practiceAnswerListener) {
    userInput.removeEventListener('input', practiceAnswerListener);
  }

  let answer = window[practiceName](problemContainer);
  startTimer();

  const checkAnswer = () => {
    const input = userInput.value.trim();
    if (Array.isArray(answer)) {
      const answers = answer.map((item) => item.toString());
      if (answers.includes(input)) {
        timer.innerHTML = `Previous Question: ${stopTimer()}s`;
        userInput.value = '';
        problemContainer.innerHTML = '';
        answer = window[practiceName](problemContainer);  
        startTimer();
      }
    } else if (input === String(answer)) {
      timer.innerHTML = `Previous Question: ${stopTimer()}s`;
      userInput.value = '';
      problemContainer.innerHTML = '';
      answer = window[practiceName](problemContainer);
      startTimer();
    }
  }

  practiceAnswerListener = checkAnswer;
  userInput.addEventListener('input', practiceAnswerListener);
  practiceInterval = setInterval(checkAnswer, 200);
}



/*
  Practice Questions
*/

//asks the user to simplify the numerator and denominator of fractions
function fractionSimplifying(problemContainer) {
  const questionSelector = Math.random();
  let numerator;
  let denominator;

  if (questionSelector < 0.7) {
    const commonNum = Math.floor(Math.random() * 20) + 1;
    numerator = commonNum * (Math.floor(Math.random() * 10) + 1);
    denominator = commonNum * (Math.floor(Math.random() * 10) + 1);
  } else if (questionSelector < 0.85) {
    numerator = Math.floor(Math.random() * 199) + 1;
    denominator = Math.floor(Math.random() * 200) + 1;
  } else {
    let questionSelector2 = Math.random();
    if (questionSelector2 < 0.5) {
      denominator = 990;
    } else {
      denominator = 999;
    }
    numerator = Math.floor(Math.random() * 900) + 1;
  }

  problemContainer.innerHTML = `<p>\\(\\frac{${numerator}}{${denominator}}\\)</p>`;
  MathJax.typeset();

  return fracAnswer(numerator / denominator);
}
//asks the user to either find the square of 1-60 or cube of 1-20
function squaresCubes(problemContainer) {
  const questionSelector = Math.random();

  if (questionSelector < 0.75) {
    const square = Math.floor(Math.random() * 60) + 1;
    problemContainer.innerHTML = `${square}²`;
    return Math.pow(square, 2);
  } else {
    const cube = Math.floor(Math.random() * 20) + 1;
    problemContainer.innerHTML = `${cube}³`;
    return Math.pow(cube, 3);
  }
}
//generates a repeating decimal and asks the user to convert that into a fraction
function decimalToFraction(problemContainer) {

  const questionSelector = Math.random();
  let denominator;
  let numerator;

  if (questionSelector < 0.1) {
    denominator = 6;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.2) {
    denominator = 7;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.3) {
    denominator = 8;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.4) {
    denominator = 9;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.5) {
    denominator = 11;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.6) {
    denominator = 12;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.7) {
    denominator = 15;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  } else if (questionSelector < 0.8) {
    denominator = 16;
    numerator = Math.floor(Math.random() * (denominator - 1)) + 1;
  }
  
  [numerator, denominator] = simplify(numerator, denominator);
  const decimal = Math.trunc((numerator / denominator) * Math.pow(10, 6)) / Math.pow(10, 6);
  problemContainer.textContent = decimal.toString();
  
  return `${numerator}/${denominator}`;
  
}
//generates several numbers and asks the user for their sum
function addSubtractNumbers(problemContainer) {
  return [q1, q2][Math.floor(Math.random() * 2)](problemContainer);

  function addSubtractManyNumbers(problemContainer) {
    
  }
}
//generates a cubic equation and asks the user for [a + b][b + c][a + c], where a, b, and c are the roots
function cubicRootABC(problemContainer) {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const c = Math.floor(Math.random() * 10) + 1;
  const d = Math.floor(Math.random() * 10) + 1;
  problemContainer.innerHTML = `<p>Find [a + b][b + c][a + c] of ${a}x³ + ${b}x² + ${c}x + ${d}, where a, b, and c are roots</p>`;
  let num = (a * d) - (b * c);
  let den = a * a;
  return fracAnswer(num / den);
}
//generates a 3x3 matrix and asks the user for its determinant
function determinant3x3(problemContainer) {
  const matrix = [];
  for (let i = 0; i < 3; i++) {
    const row = [];
    for (let j = 0; j < 3; j++) {
      if (Math.random() < 0.4) {
        row.push(0);
      } else {
        row.push(Math.floor(Math.random() * 10) + 1);
      }
    }
    matrix.push(row);
  }

  problemContainer.innerHTML =  `Find the determinant of the following matrix: 
                                $$\\begin{bmatrix}
                                ${matrix[0][0]} & ${matrix[0][1]} & ${matrix[0][2]} \\\\
                                ${matrix[1][0]} & ${matrix[1][1]} & ${matrix[1][2]} \\\\
                                ${matrix[2][0]} & ${matrix[2][1]} & ${matrix[2][2]}
                                \\end{bmatrix}$$`;
  
  MathJax.typeset();

  const determinant = matrix[0][0] * (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) - matrix[0][1] * (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
    matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0]);
  return determinant;
}
//generates a double integral and asks the user to either add or subtract it
function doubleIntegralAddSubtract(problemContainer) {
  const a = Math.floor(Math.random() * 5) + 1;
  const b = Math.floor(Math.random() * 5) + 1 + a;
  const c = Math.floor(Math.random() * 5) + 1;
  const d = Math.floor(Math.random() * 5) + 1 + c;
  const sign = Math.random() < 0.5 ? '+' : '-';
  
  problemContainer.innerHTML = `\\(\\displaystyle \\int_{${a}}^{${b}} \\int_{${c}}^{${d}} (x ${sign} y) dx dy\\)`;
  MathJax.typeset();
  
  if (sign === '+') {
    return fracAnswer((b-a)*(d-c)*(a + b + c + d) / 2);
  } else {
    return fracAnswer((b-a)*(d-c)*(c + d - a - b) / 2);
  }
}
//converting bases
function convertingBases(problemContainer) {
  return q28(problemContainer);
}
//dividing numbers in non-10 bases and finding the remainder
function dividingBases(problemContainer) {
  return q46(problemContainer);
}
//fractions with denominators of 99, 999, 90, 990, and 900
function den90fraction(problemContainer) {
  return q38(problemContainer);
}
//multiply a 3 digit number by a 2 digit number
function multiplication3x2(problemContainer) {
  return q14(problemContainer);
}
//multiplication and division estimation
function estimateMultiplicationAndDivision(problemContainer) {
  return [q20, q20, q50][Math.floor(Math.random() * 3)](problemContainer);
}
//multipliction estimation with 3 numbers
function estimateMultiplication3numbers(problemContainer) {
  let a = Math.floor(Math.random() * 1100) + 100;
  let b = Math.floor(Math.random() * 1100) + 100;
  let c = Math.floor(Math.random() * 100) + 10;

  problemContainer.innerHTML = `<p>\\(${a}\\times${b}\\times${c} = \\)____</p>`;
  MathJax.typeset();
  return getEstimateRange(a * b * c);
}
//adding two consecutive squares
function addingTwoConsecutiveSquares(problemContainer) {
  let a = Math.floor(Math.random() * 41) + 20;
  let b = a + 1;

  problemContainer.innerHTML = `<p>\\(${b}^2 + ${a}^2\\) = ____</p>`;
  MathJax.typeset();
  return a*a + b*b;
}
//various interest questions
function interest(problemContainer) {
  let a = Math.floor(Math.random() * 91) + 20;
  let b = Math.floor(Math.random() * 15) + 1;

  if (Math.random() < 0.2 &&  b < 10) {
    b += math.divide([1, 2, 3, 5][Math.floor(Math.random() * 4)], 10);
    
    problemContainer.innerHTML = `The interest on $${a} at ${b}% is ____ (round to 2 decimal places)`;
  } else {
    problemContainer.innerHTML = `The interest on $${a} at ${b}% is ____ (round to 2 decimal places)`;
  }
  MathJax.typeset();
  return moneyFormat(math.divide(a * b, 100));
}
//convert fluids from one unit to another
function unitConversions(problemContainer) {
  const fluidConversions = {
    gallons: 1,
    quarts: 4,
    pints: 8,
    cups: 16,
    ounces: 128,
  };

  let array = Object.entries(fluidConversions);
  let a = array[Math.floor(Math.random() * array.length)];
  array.splice(array.indexOf(a), 1);
  let b = array[Math.floor(Math.random() * array.length)];

  let c;
  if (a[0] === 'gallons') {
    c = math.divide(Math.floor(Math.random() * 20) + 1, 5);
  } else if (a[0] === 'quarts') {
    c = math.divide(Math.floor(Math.random() * 10) + 6, 2);
  } else if (a[0] === 'pints') {
    c = Math.floor(Math.random() * 18) + 13;
  } else if (a[0] === 'cups') {
    c = Math.floor(Math.random() * 40) + 20;
  } else if (a[0] === 'ounces') {
    c = Math.floor(Math.random() * 80) + 71;
  }

  let answer = c * math.divide(b[1], a[1]);

  problemContainer.innerHTML = `\\(\\text{What is ${c} ${a[0]} in ${b[0]}? }\\)`;
  MathJax.typeset();
  return fracAnswer(answer);
}
//find the sum of the first n prime numbers
function sumOfPrimeNumbers(problemContainer) {
  let numbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];

  let answerIndex = Math.floor(Math.random() * (numbers.length - 4)) + 5;
  let answer = 0;
  for (let i = 0; i < answerIndex; i++) {
    answer += numbers[i];
  }
  if (answerIndex <= 4) {
    problemContainer.innerHTML = `${numbers[0]} + ${numbers[1]} + ${numbers[2]} + ${numbers[3]} = ____`;
  } else {
    problemContainer.innerHTML = `${numbers[0]} + ${numbers[1]} + ${numbers[2]} + ... + ${numbers[answerIndex - 1]} = ____`;
  }
  MathJax.typeset();
  return answer;
}
//find the nth prime number
function primeNumbers(problemContainer) {
  let numbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  
  let answerIndex = Math.floor(Math.random() * (numbers.length));
  problemContainer.innerHTML = `What is the ${answerIndex + 1}th prime number? ____`;
  MathJax.typeset();
  return numbers[answerIndex];
}
//find the sum of the interior angles, each interior angle, or each exterior angle of a regular polygon
function anglesOfAPolygon(problemContainer) {
  let n = [3, 4, 5, 6, 8, 9, 10, 12][Math.floor(Math.random() * 8)];
  let version = Math.floor(Math.random() * 3);

  let answer;
  if (version === 0) {
    answer = (n - 2) * 180;
    problemContainer.innerHTML = `What is the sum of the interior angles of a polygon with ${n} sides? ____`;
  } else if (version === 1) {
    answer = ((n-2) * 180) / n;
    problemContainer.innerHTML = `What is the measure of each interior angle of a regular polygon with ${n} sides? ____`;
  } else if (version === 2) {
    answer = 360 / n;
    problemContainer.innerHTML = `What is the measure of each exterior angle of a regular polygon with ${n} sides? ____`;
  }
  return answer;
}
//find the cube of a 3-digit number
function threeDigitNumberCubed(problemContainer) {
  let n = 100 * (Math.floor(Math.random() * 5) + 1) + Math.floor(Math.random() * 5);
  let answer = n * n * n;
  problemContainer.innerHTML = `<p>\\(${n}^3\\) = ____</p>`;
  MathJax.typeset();
  return answer;
}
//Doing a mix of multiplication and division estimation with 3 numbers
function variedEstimationWith3Numbers(problemContainer) {
  let a = Math.floor(Math.random() * 1100) + 100;
  let b = Math.floor(Math.random() * 1100) + 100;
  let c = Math.floor(Math.random() * 91) + 10;

  problemContainer.innerHTML = Math.random() > 0.5 ? `<p>*\\(${a}\\times${b}\\div${c}\\) = ____</p>` : `<p>*\\(${a}\\div${c}\\times${b}\\) = ____</p>`;
  MathJax.typeset();
  return getEstimateRange(a * b / c);
}

