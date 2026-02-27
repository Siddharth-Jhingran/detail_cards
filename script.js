var arr= [23,434,45,56,67,78,89,90]
var newarr= [...arr]
newarr.splice(2,3)
console.log(arr)
console.log(newarr)
console.log(JSON.parse(localStorage.getItem('all-user')))