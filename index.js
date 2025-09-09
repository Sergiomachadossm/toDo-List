// const h1 = document.getElementById("title");
// const divJoin = document.getElementById("divJoin");
// const divAddTasks = document.getElementById("addTasks");

const container = document.createElement("div");
container.id = "divContainer";

const divJoin = document.createElement("div")
divJoin.id = "divJoin"

const divAddTasks = document.createElement("div")
divAddTasks.id = "addTasks"

const h1 = document.createElement("h1")
h1.id = "title"
h1.innerText = "To Do List"

const divList = document.createElement("div");
divList.id = "divToDoList";

const ul = document.createElement("ul");
ul.id = "list";

const labelList = document.createElement("label");
labelList.htmlFor = "name";
labelList.innerText = "Nome tarefa:";
labelList.style.color = "red"
labelList.style.fontSize = "1.5rem"

const inputList = document.createElement("input");
inputList.type = "text";
inputList.id = "name";

const button = document.createElement("button");
button.type = "button";
button.id = "btnList";
button.innerText = "Adionar tarefa";

button.addEventListener("click", () => {
  const inputValue = document.getElementById("name").value;
  if (inputValue !== "") {
    const li = document.createElement("li");
    li.innerText = inputValue;

    let finishTask = false;

    const btnLi = document.createElement("button");
    btnLi.type = "button";
    btnLi.innerText = "Concluir tarefa";
    btnLi.classList = "buttonFinish";
    btnLi.id = "btnFinish";
    btnLi.addEventListener("click", () => {
      if (!finishTask) {
        li.style.textDecoration = "line-through";
        btnLi.style.backgroundColor = "rgb(120, 185, 120)"
        btnLi.innerText = "Concluída"
        finishTask = true;
        alert("Tarefa concluída");
      } else {
        li.style.textDecoration = "none";
        btnLi.style.backgroundColor = ""
        btnLi.innerText = "Concluir tarefa"
        finishTask = false;
        alert("A tarefa foi restaurada");
      }
    });

    const btnExclude = document.createElement("button");
    btnExclude.type = "button";
    btnExclude.id = "btnExc";
    btnExclude.classList = "buttonExc";
    btnExclude.innerText = "Excluir tarefa";
    btnExclude.addEventListener("click", () => {
      if (finishTask) {
        li.remove();
        alert("Tarefa excluída com sucesso");
      } else {
        alert("Marque a tarefa como concluída para apagar");
      }
    });


    document.getElementById("name").value = "";
    li.append(btnLi, btnExclude);
    ul.append(li);
  } else {
    alert("Insira uma tarefa");
  }
});

divList.append(ul);
divAddTasks.append(h1, labelList, inputList, button);
divJoin.append(divAddTasks, divList);
container.append(divJoin);
document.body.appendChild(container);
