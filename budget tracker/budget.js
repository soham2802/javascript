// function BT() {
//     let name = document.getElementById("name").value;
//     let amount = document.getElementById("amount").value;
//     let type ;
//     if (amount < 0) {
//         type = "expense";
//     }else {
//         type = "income";
//     }

//     let tr = JSON.parse(localStorage.getItem("items"));

//     if(tr == null){
//         tr = [];
//     }

//       tr.push({
//         name:name,
//         amount:amount,
//         type:type
//       });

//      localStorage.setItem("items", JSON.stringify(tr));

//       let sum = 0;
//       let income = 0;
//       let expense = 0;
      
//       tr.forEach(x => {
//         sum += parseInt(x.amount);
//         if(x.type == "income"){
//             income += parseInt(x.amount);
//         }
//       });

//       document.getElementById("total").innerHTML = sum ;
//       document.getElementById("in").innerHTML = income;
//       document.getElementById("ex").innerHTML = expense;

//       let list = document.getElementById("list");
//       let li = document.createElement("li");

//       let node = document.createTextNode(name + " " + amount);

//       li.appendChild(node)

//       list.appendChild(li)

//       document.getElementById("list").appendChild = list;
// }


function BT(){
    let name = document.getElementById("name").value ;
    let amount = document.getElementById("amount").value ;

    let type;
    if(amount < 0){
        type = "expense";
    }else{
        type = "income";
    }

    let tr = JSON.parse(localStorage.getItem("items"));

    if(tr == null){
        tr = [] ;
    }

    tr.push({
        name : name,
        amount : amount,
        type : type
    });

    localStorage.setItem("items", JSON.stringify(tr));

    let sum = 0;
    let income = 0;                 
    let expense = 0 ;

    tr.forEach(x => {
        sum += parseInt(x.amount);
        if(x.type == "income"){
            income += parseInt(x.amount); 
        }else{
            expense += parseInt(x.amount);  
        }
    });

    document.getElementById("tot").innerHTML = sum ;
     document.getElementById("in").innerHTML = income ;
      document.getElementById("ex").innerHTML = expense ;


      let list = document.getElementById("list");
      let li = document.createElement("li");

      let node = document.createTextNode(name + " " + amount);

      li.appendChild(node)

      list.appendChild(li)

    //   document.getElementById("list").appendChild = list;
    
}