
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
    ...Array.from({ length: 8 }, (_, i) => ({
        id: i + 18,
        question: `This is aptitude question number ${i + 18}. What is the correct option?`,
        options: [
            `Option A for question ${i + 18}`,
            `Option B for question ${i + 18}`,
            `Option C for question ${i + 18}`,
            `Option D for question ${i + 18}`,
        ],
        answer: `Option B for question ${i + 18}`,
    }))
];

export const debuggingProblems = {
    2: { // Round 2
        python: {
            title: "Python - List Modification Bug",
            language: "python",
            code: `def add_item(my_list=[]):
    my_list.append("item")
    return my_list

list1 = add_item()
print(list1)
list2 = add_item()
print(list2) # Unexpected output?`,
            description: "The function `add_item` is expected to return a list with a single 'item'. However, subsequent calls produce unexpected results. Find and fix the bug."
        },
        java: {
            title: "Java - String Comparison Bug",
            language: "java",
            code: `public class StringComparison {
    public static void main(String[] args) {
        String str1 = new String("hello");
        String str2 = new String("hello");

        if (str1 == str2) {
            System.out.println("Strings are equal");
        } else {
            System.out.println("Strings are not equal");
        }
    }
}`,
            description: "This code always prints 'Strings are not equal' even though the strings have the same value. Explain why and correct the code to properly compare the strings."
        }
    },
    3: { // Round 3
        python: {
            title: "Python - Logic Error in Factorial",
            language: "python",
            code: `def factorial(n):
    if n == 0:
        return 0 # Logical error here
    else:
        return n * factorial(n-1)`,
            description: "The factorial of 0 is 1, but this function returns 0. It also fails for other numbers. Identify the logical error and correct the implementation."
        },
        java: {
            title: "Java - Infinite Loop in Binary Search",
            language: "java",
            code: `class BinarySearch {
    int binarySearch(int arr[], int l, int r, int x) {
        if (r >= l) {
            int mid = l + (r - l) / 2;
            if (arr[mid] == x) return mid;
            if (arr[mid] > x) return binarySearch(arr, l, mid - 1, x);
            // This might cause an infinite loop
            return binarySearch(arr, mid, r, x);
        }
        return -1;
    }
}`,
            description: "This binary search implementation can enter an infinite loop under certain conditions. Identify the flawed logic in the recursive call and fix it."
        }
    }
};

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
        { round: 'Logic Debugging', marks: 35, total: 35 },
    ]
}
