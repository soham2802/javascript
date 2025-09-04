function celtofer(){
    let cel = document.getElementById("cel").value;
    let fer = (cel * 9/5) + 32;
    document.getElementById("fer").value = fer
}

function fertocel(){
    let fer = document.getElementById("fer").value;
    let cel = (fer - 32) * 5/9;
    document.getElementById("cel").value = cel
}