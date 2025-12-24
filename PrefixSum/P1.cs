public class PrefixSum
{
    public static void P1()
    {
        int[] arr = { 1, 2, 3, 4, 5 };
        int n = arr.Length;
        int[] prefixSum = new int[n];

        // Compute prefix sums
        prefixSum[0] = arr[0];
        for (int i = 1; i < n; i++)
        {
            prefixSum[i] = prefixSum[i - 1] + arr[i];
        }

        // Output the prefix sums
        for (int i = 0; i < n; i++)
        {
            System.Console.Write(prefixSum[i] + " ");
        }
    }
}