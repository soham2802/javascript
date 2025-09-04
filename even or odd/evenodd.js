const number = [];
function showEven() {
    let x = document.getElementById("num").value;

    number.push(x);

    let even = number.filter((x)=> x % 2 == 0);
    let odd = number.filter((x)=> x % 2 !==0);

    document.getElementById("res1").innerHTML = "Even number: " + even;
    document.getElementById("res2").innerHTML = "Odd number: " + odd;

    

}