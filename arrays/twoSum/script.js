const nums3 = [3, 3];
const nums2 = [3, 2, 4];
const nums1 = [2, 7, 11, 15];
const target = 9;
// this function is more optimized and very fast
//  using hashmap
var twoSum = function (nums, target) {
  const numberHashMap = new Map();
  for (let c = 0; c < nums.length; c++) {
    const firstNum = target - nums[c];
    // when hashMap dont have
    if (!numberHashMap.has(firstNum)) {
      numberHashMap.set(nums[c], c);
    } else {
      // when hashmap has already
      return [numberHashMap.get(firstNum), c];
    }
  }
  // when we dont found any thing
  return [];
};

console.log(twoSum(nums3, 6));

// this solution is less fater because this one is without
// using hashmap
var twoSumTwo = function (nums, target) {
  let index = 1;
  let checkedElement = 0;
  while (checkedElement < nums.length) {
    // return imidiatly indexes when we found them
    if (nums[checkedElement] + nums[index] === target) {
      return [checkedElement, index];
    }
    // when index reach the end of array
    if (index === nums.length - 1) {
      // move 1 step forward to the next number in array
      checkedElement += 1;
      // make index equal checkedElement but after we will
      // increment it by 1
      index = checkedElement;
    }
    // increment index position
    index++;
  }
  // when we dont found any thing
  return [];
};
