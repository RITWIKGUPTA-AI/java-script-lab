
let titleElem = document.getElementById("title");
let descriptionElem = document.getElementById("description");
let dateElem = document.getElementById("date");
let addtodobtnElem = document.getElementById("addTodo");

let todolist = [];

addtodobtnElem.addEventListener('click', function () {
    let title = titleElem.value;
    let description = descriptionElem.value;
    let date = dateElem.value;

    if (!title || !description || !date) {
        alert("Enter all values");
        return;
    }

    todolist.push({
        title: title,
        description: description,
        date: date
    });

    titleElem.value = "";
    descriptionElem.value = "";
    dateElem.value = "";

    renderElement();
});

let listtodoelem = document.getElementById("listTodo");

function renderElement() {
    listtodoelem.innerHTML = "";

    let fragmentElem = document.createDocumentFragment();

    for (let i = 0; i < todolist.length; i++) {
        let displaytitle = todolist[i].title;
        let displaydescription = todolist[i].description;
        let displaydate = todolist[i].date;

        let divElem = document.createElement("div");

        let titleparaelem = document.createElement("p");
        let descriptionparaelem = document.createElement("p");
        let dateparaelem = document.createElement("p");

        titleparaelem.textContent = displaytitle;
        descriptionparaelem.textContent = displaydescription;
        dateparaelem.textContent = displaydate;

        let removebtnelem = document.createElement("button");
        removebtnelem.textContent = "remove";

        removebtnelem.addEventListener('click', function () {
            todolist.splice(i, 1);
            renderElement();
        });

        divElem.append(titleparaelem, descriptionparaelem, dateparaelem, removebtnelem);

        fragmentElem.appendChild(divElem);
    }

    listtodoelem.appendChild(fragmentElem);
}
