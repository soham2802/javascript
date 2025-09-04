function checkPrime() {
  let x = parseInt(document.getElementById("num").value);
  let flag = true;

  for (let i = 2; i < x; i++){
    if(x % i == 0){
      flag = false;
    }
  }
  if (flag == true){
    document.getElementById("result").innerHTML = "it is prime number ✅";
  }
  else {
    document.getElementById("result").innerHTML = "it is not prime number ❌";
  }
}