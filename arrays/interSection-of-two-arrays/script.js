// problem in leetcode 349. Intersection of two Arrays

const nums1 = [1, 2, 2, 1];
const nums2 = [2, 2];
const nums11 = [4, 9, 5];
const nums22 = [9, 4, 9, 8, 4];

var intersection = function (nums1, nums2) {
  const firstArray = new Set(nums1);
  const secondeArray = new Set(nums2);
  const mySet = new Set();
  for (const num of firstArray) {
    if (secondeArray.has(num) && firstArray.has(num)) mySet.add(num);
  }
  return Array.from(mySet);
};
console.log(intersection(nums11, nums22));
