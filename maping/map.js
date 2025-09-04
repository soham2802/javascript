const salaries = [];
function mapping(){
let x = document.getElementById("n1").value ;
salaries.push(x)
let newSalaries = salaries.map((nextValue) => nextValue * 2);
document.getElementById("output").innerHTML = newSalaries ;
}

  
