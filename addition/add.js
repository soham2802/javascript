function addition() {
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a+b ;

    document.getElementById("res").innerHTML = "Addition of two number is: " + c ;
}

function multiplication() {
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a*b ;

    document.getElementById("res").innerHTML = "multiplication of two number is: " + c ;
}

function subtracation() {
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a-b ;

    document.getElementById("res").innerHTML = "subtracation of two number is: " + c ;
}

function division() {
    let a = parseInt(document.getElementById("n1").value);
    let b = parseInt(document.getElementById("n2").value);

    let c = a/b ;

    document.getElementById("res").innerHTML = "division of two number is: " + c ;
}