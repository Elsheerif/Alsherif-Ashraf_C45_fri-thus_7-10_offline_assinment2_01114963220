/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findKthPositive = function (arr, k) {
    for (let i = 0; i < arr.length; i++) {
     
        if (arr[i] - (i + 1) >= k) {
            return k + i;
        }
    }
 
    return k + arr.length;
};