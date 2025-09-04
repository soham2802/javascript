// function sortNums(){
//   let s=parseInt(document.getElementById("nums").value.split(",").map(Number))  ;
//   let o=document.getElementById("order").value;
//   s.sort((a,b)=>o=="asc"?a-b:b-a);
//   document.getElementById("res").innerHTML=arr.join(", ");
// }



// function sortNums() {
//   let arr = document.getElementById("nums").value.split(",").map(Number);
  
//   if (document.getElementById("order").value === "asc") arr.sort((a,b)=>a-b);
//   else arr.sort((a,b)=>b-a);

//   document.getElementById("res").innerHTML = "Sorted numbers: " + arr.join(", ");
// }




 const array = [];
 function sortNums() {
  let arr = document.getElementById("nums").value;
  array.push(arr);
  document.getElementById("res").innerHTML = "Main Array: " + JSON.stringify(array);
  
  let ascending = array.sort(function(a,b){return a-b});
    document.getElementById("res1").innerHTML = "ascending numbers: " + ascending;
  
   let small = ascending[0];
    document.getElementById("res2").innerHTML = "smallest  number: " + small;

   let large = ascending[ascending.length - 1];
    document.getElementById("res3").innerHTML = "largest number: " + large;
}


