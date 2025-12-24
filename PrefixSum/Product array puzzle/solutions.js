class Solution {
    productExceptSelf(arr) {
        const n = arr.length;
        let res = new Array(n).fill(1);

        // Calculate Prefix products: res[i] contains product of elements to the left of i
        let left = 1;
        for (let i = 0; i < n; i++) {
            res[i] = left;
            left *= arr[i];
        }

        // Calculate Suffix products on the fly: multiply prefix with product of elements to the right
        let right = 1;
        for (let i = n - 1; i >= 0; i--) {
            res[i] *= right;
            right *= arr[i];
        }

        return res;
    }
}