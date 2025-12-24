// User function Template for javascript
/**
 * @param {number} N
 * @param {number} K
 * @param {number[]} A
 * @returns {number}
 */

class Solution {
    // Function to count the total number of distinct subsequences.
    totalCuts(N, K, A) {
        // your code here
        let rightMin = [];
        let leftMax = [];
        
        leftMax[0] = A[0];
        rightMin[N-1] = A[N-1];
        
        for(let i = 1, j= N-2; i < A.length ; i++, j--){
            
            leftMax[i] = Math.max(A[i], leftMax[i-1]);
            rightMin[j] = Math.min(A[j], rightMin[j+1]);
        }
        
        let cutCounts = 0;
        for(let k=0; k < N-1; k++){
            if(rightMin[k+1] + leftMax[k] >= K)
                cutCounts++;
        }
        
        return cutCounts;
    }
} 