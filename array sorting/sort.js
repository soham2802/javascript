const array = [];
 function sortarray() {
  let x = document.getElementById("s1").value;
  array.push(x);
    document.getElementById("res").innerHTML = "Main: " + array;

    let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("res1").innerHTML = "ascending numbers: " + ascending;
    
    let descending = array.sort(function(a,b){return b-a});
    document.getElementById("res2").innerHTML = "descending numbers: " + descending;
 }