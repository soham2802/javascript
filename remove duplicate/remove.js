const array= [];
function click1() {
    let x = document.getElementById("s1").value;
    array.push(x);
    document.getElementById("res").innerHTML = "main: " + array;


    let remove = [...new Set(array)]
    document.getElementById("res1").innerHTML = "new value: " + remove;

}