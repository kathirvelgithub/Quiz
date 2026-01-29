export const aptitudeQuestions = Array.from({ length: 25 }, (_, i) => ({
    id: i + 1,
    question: `This is aptitude question number ${i + 1}. What is the correct option?`,
    options: [
        `Option A for question ${i + 1}`,
        `Option B for question ${i + 1}`,
        `Option C for question ${i + 1}`,
        `Option D for question ${i + 1}`,
    ],
    answer: `Option B for question ${i + 1}`,
}));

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
