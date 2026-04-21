function sumArray(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }

    return sum;
}
const Number=[1,55,88,77,33];
console.log("sum of elements is" , sumArray(Number));