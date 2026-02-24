
export const aptitudeQuestions = [
    {
        id: 1,
        question: "What is the output of: print(bool(\"False\"))",
        options: [
            "False",
            "True",
            "Error",
            "None",
        ],
        answer: "True",
    },
    {
        id: 2,
        question: "What is the output of the following code?\n\ncount = 0\nfor i in range(3):\n    count += 1\nprint(count)",
        options: [
            "2",
            "3",
            "4",
            "Error",
        ],
        answer: "3",
    },
    {
        id: 3,
        question: "What is the output of the following code?\n\nx = \"5\"\ny = 3\nprint(x * y)",
        options: [
            "8",
            "15",
            "555",
            "Error",
        ],
        answer: "555",
    },
    {
        id: 4,
        question: "nums = [2, 2, 1] — Which number appears only once?",
        options: [
            "2",
            "1",
            "0",
            "None",
        ],
        answer: "1",
    },
    {
        id: 5,
        question: "flag = \"False\"\nif flag:\n    print(\"Yes\")\n\nWhy does it print \"Yes\"?",
        options: [
            "String truthy",
            "Syntax error",
            "Comparison issue",
            "Runtime bug",
        ],
        answer: "String truthy",
    },
    {
        id: 6,
        question: "What is the output of: print(type(10/3))",
        options: [
            "<class 'int'>",
            "<class 'float'>",
            "<class 'double'>",
            "Error",
        ],
        answer: "<class 'float'>",
    },
    {
        id: 7,
        question: "What is the output of the following code?\n\na = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
        options: [
            "[1, 2, 3]",
            "[4]",
            "[1, 2, 3, 4]",
            "Error",
        ],
        answer: "[1, 2, 3, 4]",
    },
    {
        id: 8,
        question: "nums=[0,1,0,3] — Move zeroes to the end of the array.",
        options: [
            "[1,3,0,0]",
            "[0,0,1,3]",
            "[1,0,0,3]",
            "[3,1,0,0]",
        ],
        answer: "[1,3,0,0]",
    },
    {
        id: 9,
        question: "nums=[1,1,1], k=2 — How many subarrays sum to 2?",
        options: [
            "1",
            "2",
            "3",
            "0",
        ],
        answer: "2",
    },
    {
        id: 10,
        question: "s=\"abcabcbb\" — What is the length of the longest substring without repeating characters?",
        options: [
            "3",
            "4",
            "1",
            "2",
        ],
        answer: "3",
    },
    {
        id: 11,
        question: "What is the output of this Java code?\n\nint x=10;\nSystem.out.println(x++);",
        options: [
            "9",
            "10",
            "11",
            "Error",
        ],
        answer: "10",
    },
    {
        id: 12,
        question: "What does this Java code print?\n\nString a=\"Hi\";\nString b=new String(\"Hi\");\nSystem.out.print(a==b);",
        options: [
            "true",
            "false",
            "Error",
            "None",
        ],
        answer: "false",
    },
    {
        id: 13,
        question: "What is the output of this Java code?\n\nfor(int i=1; i<=3; i++) System.out.print(i);",
        options: [
            "123",
            "012",
            "321",
            "Error",
        ],
        answer: "123",
    },
    {
        id: 14,
        question: "What does this Java code snippet output?\n\nint power=0;\nif(power!=1) System.out.print(\"OFF\");",
        options: [
            "ON",
            "OFF",
            "Error",
            "No output",
        ],
        answer: "OFF",
    },
    {
        id: 15,
        question: "What is the result of `int x=10/0;` in Java?",
        options: [
            "0",
            "Infinity",
            "An ArithmeticException is thrown",
            "The code does not compile",
        ],
        answer: "An ArithmeticException is thrown",
    },
    {
        id: 16,
        question: "What is the time complexity of a binary search algorithm?",
        options: [
          "O(n)",
          "O(log n)",
          "O(n^2)",
          "O(1)",
        ],
        answer: "O(log n)",
    },
    {
        id: 17,
        question: "Given nums = [2, 7, 11, 15] and target = 9, which two numbers sum to the target?",
        options: [
          "2, 7",
          "2, 11",
          "7, 15",
          "2, 15",
        ],
        answer: "2, 7",
    },
    {
        id: 18,
        question: "What is the output of the following Python code?\n\ndef foo(x, lst=[]):\n    lst.append(x)\n    return lst\n\nprint(foo(1))\nprint(foo(2))",
        options: [
            "[1] [2]",
            "[1] [1, 2]",
            "[1, 2] [1, 2]",
            "Error",
        ],
        answer: "[1] [1, 2]",
    },
    {
        id: 19,
        question: "Which data structure uses FIFO (First In, First Out) ordering?",
        options: [
            "Stack",
            "Queue",
            "Binary Tree",
            "Hash Map",
        ],
        answer: "Queue",
    },
    {
        id: 20,
        question: "What is the output of this Java code?\n\nint[] arr = {1, 2, 3};\nSystem.out.println(arr.length);",
        options: [
            "2",
            "3",
            "4",
            "Error",
        ],
        answer: "3",
    },
    {
        id: 21,
        question: "What does the `finally` block do in Java exception handling?",
        options: [
            "Executes only when an exception occurs",
            "Executes only when no exception occurs",
            "Always executes whether or not an exception occurs",
            "Prevents the exception from being thrown",
        ],
        answer: "Always executes whether or not an exception occurs",
    },
    {
        id: 22,
        question: "What is the output of: print([i**2 for i in range(4)])",
        options: [
            "[1, 4, 9, 16]",
            "[0, 1, 4, 9]",
            "[0, 2, 4, 6]",
            "Error",
        ],
        answer: "[0, 1, 4, 9]",
    },
    {
        id: 23,
        question: "What is the space complexity of a recursive Fibonacci function without memoization?",
        options: [
            "O(1)",
            "O(n)",
            "O(n^2)",
            "O(2^n)",
        ],
        answer: "O(n)",
    },
    {
        id: 24,
        question: "What is the output of the following code?\n\nx = {1, 2, 3}\ny = {2, 3, 4}\nprint(x & y)",
        options: [
            "{1, 2, 3, 4}",
            "{2, 3}",
            "{1, 4}",
            "Error",
        ],
        answer: "{2, 3}",
    },
    {
        id: 25,
        question: "In Java, which keyword is used to prevent a class from being inherited?",
        options: [
            "static",
            "abstract",
            "final",
            "private",
        ],
        answer: "final",
    }
];

export type DebugLanguage = 'python' | 'java' | 'c' | 'cpp';

export type DebuggingProblem = {
    id: number;
    title: string;
    description: string;
    code: Record<DebugLanguage, string>;
};

export const debugLanguages: { value: DebugLanguage; label: string }[] = [
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "c", label: "C" },
    { value: "cpp", label: "C++" },
];

export const debuggingProblems: DebuggingProblem[] = [
    {
        id: 1,
        title: "Swap Two Numbers",
        description: "The code tries to swap the values of two variables but produces incorrect output. Find and fix the bug.",
        code: {
            python: `a = 5
b = 10
b = a
a = b
print("a =", a, "b =", b)`,
            java: `public class Swap {
    public static void main(String[] args) {
        int a = 5, b = 10;
        b = a;
        a = b;
        System.out.println("a = " + a + " b = " + b);
    }
}`,
            c: `#include <stdio.h>
int main() {
    int a = 5, b = 10;
    b = a;
    a = b;
    printf("a = %d b = %d\\n", a, b);
    return 0;
}`,
            cpp: `#include <iostream>
using namespace std;
int main() {
    int a = 5, b = 10;
    b = a;
    a = b;
    cout << "a = " << a << " b = " << b << endl;
    return 0;
}`,
        },
    },
    {
        id: 2,
        title: "Sum of Array Elements",
        description: "The code is supposed to compute the sum of all elements in the array, but it returns the wrong result. Find and fix the bug.",
        code: {
            python: `nums = [1, 2, 3, 4, 5]
total = 0
for i in range(1, len(nums)):
    total += nums[i]
print("Sum:", total)`,
            java: `public class ArraySum {
    public static void main(String[] args) {
        int[] nums = {1, 2, 3, 4, 5};
        int total = 0;
        for (int i = 1; i < nums.length; i++) {
            total += nums[i];
        }
        System.out.println("Sum: " + total);
    }
}`,
            c: `#include <stdio.h>
int main() {
    int nums[] = {1, 2, 3, 4, 5};
    int total = 0;
    for (int i = 1; i < 5; i++) {
        total += nums[i];
    }
    printf("Sum: %d\\n", total);
    return 0;
}`,
            cpp: `#include <iostream>
using namespace std;
int main() {
    int nums[] = {1, 2, 3, 4, 5};
    int total = 0;
    for (int i = 1; i < 5; i++) {
        total += nums[i];
    }
    cout << "Sum: " << total << endl;
    return 0;
}`,
        },
    },
    {
        id: 3,
        title: "Find Maximum in Array",
        description: "The code is supposed to find the maximum value in the array, but it produces incorrect output. Find and fix the bug.",
        code: {
            python: `nums = [3, 7, 2, 9, 4]
max_val = 0
for n in nums:
    if n > max_val:
        n = max_val
print("Max:", max_val)`,
            java: `public class FindMax {
    public static void main(String[] args) {
        int[] nums = {3, 7, 2, 9, 4};
        int maxVal = 0;
        for (int n : nums) {
            if (n > maxVal) {
                n = maxVal;
            }
        }
        System.out.println("Max: " + maxVal);
    }
}`,
            c: `#include <stdio.h>
int main() {
    int nums[] = {3, 7, 2, 9, 4};
    int maxVal = 0;
    for (int i = 0; i < 5; i++) {
        if (nums[i] > maxVal) {
            nums[i] = maxVal;
        }
    }
    printf("Max: %d\\n", maxVal);
    return 0;
}`,
            cpp: `#include <iostream>
using namespace std;
int main() {
    int nums[] = {3, 7, 2, 9, 4};
    int maxVal = 0;
    for (int i = 0; i < 5; i++) {
        if (nums[i] > maxVal) {
            nums[i] = maxVal;
        }
    }
    cout << "Max: " << maxVal << endl;
    return 0;
}`,
        },
    },
    {
        id: 4,
        title: "Reverse a String",
        description: "The code is supposed to reverse a string but outputs it unchanged. Find and fix the bug.",
        code: {
            python: `text = "hello"
reversed_text = ""
for i in range(len(text)):
    reversed_text += text[i]
print("Reversed:", reversed_text)`,
            java: `public class ReverseString {
    public static void main(String[] args) {
        String text = "hello";
        String reversed = "";
        for (int i = 0; i < text.length(); i++) {
            reversed += text.charAt(i);
        }
        System.out.println("Reversed: " + reversed);
    }
}`,
            c: `#include <stdio.h>
#include <string.h>
int main() {
    char text[] = "hello";
    int len = strlen(text);
    char reversed[6];
    for (int i = 0; i < len; i++) {
        reversed[i] = text[i];
    }
    reversed[len] = '\\0';
    printf("Reversed: %s\\n", reversed);
    return 0;
}`,
            cpp: `#include <iostream>
#include <string>
using namespace std;
int main() {
    string text = "hello";
    string reversed = "";
    for (int i = 0; i < (int)text.length(); i++) {
        reversed += text[i];
    }
    cout << "Reversed: " << reversed << endl;
    return 0;
}`,
        },
    },
];

export type LeetcodeProblem = {
    id: number;
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    description: string;
    examples: { input: string; output: string; explanation?: string }[];
    constraints: string[];
    starterCode: Record<DebugLanguage, string>;
};

export const leetcodeProblems: LeetcodeProblem[] = [
    {
        id: 1,
        title: "Two Sum",
        difficulty: "Easy",
        description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.",
        examples: [
            { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
            { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
            { input: "nums = [3,3], target = 6", output: "[0,1]" },
        ],
        constraints: [
            "2 <= nums.length <= 10⁴",
            "-10⁹ <= nums[i] <= 10⁹",
            "-10⁹ <= target <= 10⁹",
            "Only one valid answer exists.",
        ],
        starterCode: {
            python: `class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Write your solution here
        pass`,
            java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[]{};
    }
}`,
            c: `#include <stdlib.h>
int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    // Write your solution here
    *returnSize = 2;
    int* result = (int*)malloc(2 * sizeof(int));
    return result;
}`,
            cpp: `#include <vector>
using namespace std;

class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        return {};
    }
};`,
        },
    },
    {
        id: 2,
        title: "Valid Parentheses",
        difficulty: "Easy",
        description: "Given a string `s` containing just the characters `'('`, `')'`, `'{'`, `'}'`, `'['` and `']'`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.",
        examples: [
            { input: 's = "()"', output: "true" },
            { input: 's = "()[]{}"', output: "true" },
            { input: 's = "(]"', output: "false" },
        ],
        constraints: [
            "1 <= s.length <= 10⁴",
            "s consists of parentheses only '()[]{}'.",
        ],
        starterCode: {
            python: `class Solution:
    def isValid(self, s: str) -> bool:
        # Write your solution here
        pass`,
            java: `class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}`,
            c: `#include <stdbool.h>
#include <string.h>
bool isValid(char* s) {
    // Write your solution here
    return false;
}`,
            cpp: `#include <string>
using namespace std;

class Solution {
public:
    bool isValid(string s) {
        // Write your solution here
        return false;
    }
};`,
        },
    },
    {
        id: 3,
        title: "Palindrome Number",
        difficulty: "Easy",
        description: "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.\n\nAn integer is a palindrome when it reads the same forward and backward.\n\nFor example, `121` is a palindrome while `123` is not.",
        examples: [
            { input: "x = 121", output: "true", explanation: "121 reads as 121 from left to right and from right to left." },
            { input: "x = -121", output: "false", explanation: "From left to right, it reads -121. From right to left it becomes 121-. Therefore it is not a palindrome." },
            { input: "x = 10", output: "false", explanation: "Reads 01 from right to left. Therefore it is not a palindrome." },
        ],
        constraints: [
            "-2³¹ <= x <= 2³¹ - 1",
        ],
        starterCode: {
            python: `class Solution:
    def isPalindrome(self, x: int) -> bool:
        # Write your solution here
        pass`,
            java: `class Solution {
    public boolean isPalindrome(int x) {
        // Write your solution here
        return false;
    }
}`,
            c: `#include <stdbool.h>
bool isPalindrome(int x) {
    // Write your solution here
    return false;
}`,
            cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        // Write your solution here
        return false;
    }
};`,
        },
    },
];

export const participants = [
    { id: 1, name: 'Alice Johnson', college: 'Tech University', department: 'Engineering', email: 'alice@example.com', marks: 85, rank: 2 },
    { id: 2, name: 'Bob Williams', college: 'State College', department: 'Arts & Science', email: 'bob@example.com', marks: 72, rank: 5 },
    { id: 3, name: 'Charlie Brown', college: 'City Institute', department: 'Engineering', email: 'charlie@example.com', marks: 92, rank: 1 },
    { id: 4, name: 'Diana Miller', college: 'Tech University', department: 'Arts & Science', email: 'diana@example.com', marks: 88, rank: 3 },
    { id: 5, name: 'Ethan Davis', college: 'State College', department: 'Engineering', email: 'ethan@example.com', marks: 82, rank: 4 },
];

export const userResults = {
    totalMarks: 92,
    rank: 1,
    roundWise: [
        { round: 'Aptitude', marks: 22, total: 25 },
        { round: 'Debugging', marks: 35, total: 40 },
        { round: 'Problem Solving', marks: 35, total: 35 },
    ]
}
