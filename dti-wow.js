//สร้างโมดูลแบบ CommonJS
let data1 = 'Hi'
 
const data2 = 'Hello'
 
function showHey(){
    console.log('Hey')
}
 
const sum = (n1, n2) => {
    return n1 + n2
}
 
module.exports= {
    data1,
    data2,
    showHey,
    sum
}