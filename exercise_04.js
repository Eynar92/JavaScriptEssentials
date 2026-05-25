const recursivePass = (arr, index, compare) => {
    if (index >= arr.length - 1) return arr;

    if (compare(arr[index], arr[index + 1]) > 0) {
        const temp = arr[index];
        arr[index] = arr[index + 1];
        arr[index + 1] = temp;
    }

    return recursivePass(arr, index + 1, compare);
};

const recursiveSort = (array, compare) => {
    const copy = [...array];

    const runPasses = (arr, iteration) => {
        if (iteration >= arr.length) return arr;

        const sortedArr = recursivePass(arr, 0, compare);

        return runPasses(sortedArr, iteration + 1);
    };

    return runPasses(copy, 0);
};

const numbers = [3, 1, 4, 2];

console.log("Ascendente:", recursiveSort(numbers, (a, b) => a - b)); 
console.log("Descendente:", recursiveSort(numbers, (a, b) => b - a)); 

const numbers2 = [64, 34, 25, 12, 22, 11, 90];

console.log("Ascendente:", recursiveSort(numbers2, (a, b) => a - b)); 
console.log("Descendente:", recursiveSort(numbers2, (a, b) => b - a));