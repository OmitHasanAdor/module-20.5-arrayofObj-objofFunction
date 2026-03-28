const arr = [
    { name: 'Hasan', salary: 30000 },
    { name: 'ador', salary: 30000 },
    { name: 'omit', salary: 30040 },
    { name: 'ibn Shams', salary: 30050 }
]
// for (const arr2  of arr) {
//     console.log(arr2)
// }

function matchedName(array, salary) {
    let matches = [];
    for (const arr of array) {
        if (arr.salary===salary) {
            matches.push(arr)

        }
    }
    return matches;

}
const cont = matchedName(arr, 30000)
console.log(cont)