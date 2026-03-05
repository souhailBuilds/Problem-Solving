const miniArr = [];
let arrChunks = [];

const finalArr = [];
const subbArray = 3;
let bigNum = 0;
let result = 0;

// for (let i = 1; i <= nums.length; i++) {
//   const chunck = nums.slice(i - 1, i);
//   miniArr.push(chunck);
// }

function factorialCal(val) {
  let res = 1;
  for (let i = 2; i <= val; i++) {
    res *= i;
  }
  return res;
}

function calculPosibilities(gasps, kParts) {
  const calc = gasps - kParts;
  return factorialCal(gasps) / (factorialCal(kParts) * factorialCal(calc));
}
//console.log("res", calculPosibilities(4, 2));
const nums = [1, 2, 3, 12];
for (let c = 1; c <= subbArray; c++) {
  // reset the array
  arrChunks = [];
  // push first and seconde element
  arrChunks.push(nums[c - 1]);
  arrChunks.push(nums[c]);
  finalArr.push(arrChunks);
  for (let k = 0; k < nums.length; k++) {
    // if index dont equal element that we are added push it
    if (k !== c && k !== c - 1) {
      finalArr.push(nums[k]);
    }
  }
}

const firstArray = [1, 2, 3, 4, 5];
const secondeArr = [1, 2, 3, 12];
const thirdArr = [10, 3, 1, 1];
const forthArray = [1, 6, 49, 35, 41, 4, 31, 39, 36, 39];
const lastArr = [5, 4, 3];

function subArrays(array) {
  // check inputs type
  if (!Array.isArray(array)) return;
  // to make 3 subArrays
  if (array.length < 3) return;

  const startIndex = 0;
  const lastIndex = array.length;
  let subArraysHolder = [];
  const finalArray = [];
  let cutPos = 1;
  const gaps = array.length - 1; // gaps is mean space between numbers where we can make a split
  let lastGaspIndex = gaps;
  let miniMumCost = Infinity;
  while (lastGaspIndex > cutPos) {
    // reste the holder
    subArraysHolder = [];
    const firstSubArr = array.slice(startIndex, cutPos);
    const secondeSubArr = array.slice(cutPos, lastGaspIndex);
    const thirdSubArr = array.slice(lastGaspIndex, lastIndex);
    // push them
    subArraysHolder.push(firstSubArr);
    subArraysHolder.push(secondeSubArr);
    subArraysHolder.push(thirdSubArr);
    // we calculate the minimum cost
    const sum = firstSubArr[0] + secondeSubArr[0] + thirdSubArr[0];

    // if we found a smaller sum than before we reassign miniMumCost
    if (sum < miniMumCost) miniMumCost = sum;
    // push the holder to the final array in case you wnat to see
    // all posibilities on the console
    finalArray.push(subArraysHolder);
    // if the gaps pos is biger by one
    if (lastGaspIndex - cutPos === 1) {
      // we move a step forward
      cutPos = lastGaspIndex;
      // we move back to the end off array
      lastGaspIndex = gaps;
    } else {
      lastGaspIndex -= 1;
    }
  }
  // purpose to demonstrate all posibilities that we made
  console.log("Possibilities", finalArray);
  return miniMumCost;
}

//console.log(subArrays(yes));
console.log(subArrays(forthArray));
