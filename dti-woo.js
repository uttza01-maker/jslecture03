//สร้างโมดูลแบบ CommonJS
let info1 = 'Hi'
 
const info2 = 'Hello'
 
function displayHey(){
    console.log('Hey')
}
 
const total = (n1, n2) => {
    return n1 + n2
}
 
module.exports.info1 = info1
module.exports.info2 = info2
module.exports.displayHey = displayHey
module.exports.total = total 