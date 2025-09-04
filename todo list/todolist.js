function openform() {
    document.getElementById("hiddenform").style.display = "block";
}

function closeform() {
    document.getElementById("hiddenform").style.display = "none";
}

function addtolist() {
    document.getElementById("hiddenform").style.display = "none";

    let name = document.getElementById("membername").value.trim();
    let task = document.getElementById("taskdescription").value.trim();
    let date = document.getElementById("date").value;
    let priority = document.getElementById("priority").value;

    if (name === "" || task === "" || date === "" || priority === "") {
        alert("Please fill all fields!");
        return;
    }

    let data = JSON.parse(localStorage.getItem("items"));
    if (data === null) {
        data = [];
    }

    data.push({
        name: name,
        task: task,
        date: date,
        priority: priority
    });

    localStorage.setItem("items", JSON.stringify(data));

    document.getElementById("membername").value = "";
    document.getElementById("taskdescription").value = "";
    document.getElementById("date").value = "";
    document.getElementById("priority").value = "";

    showList();
}

function showList() {
    let tbody = document.getElementById("tbody");

    while (tbody.firstChild) {
        tbody.removeChild(tbody.firstChild);
    }

    let data = JSON.parse(localStorage.getItem("items"));
    if (data === null) return;

    for (let i = 0; i < data.length; i++) {
        let item = data[i];

        let row = document.createElement("tr");

        let r1 = document.createElement("td");
        let r2 = document.createElement("td");
        let r3 = document.createElement("td");
        let r4 = document.createElement("td");

        r1.innerHTML = item.name;
        r2.innerHTML = item.task;
        r3.innerHTML = item.priority;
        r4.innerHTML = item.date;

        row.appendChild(r1);
        row.appendChild(r2);
        row.appendChild(r3);
        row.appendChild(r4);

        tbody.appendChild(row);
    }
}
window.onload = showList;
