const a = [11, 22, 33, 44, 55]
const b = [21, 31, 22, 44, 61]
function Inter () {
  let intersection = a.filter(x => b.includes(x))

  document.getElementById('res').innerHTML = 'same value is: ' + intersection
  
}