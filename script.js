
// Add butonuna tıklanıp tıklanmadığını dinle

const addTaskButton = document.querySelector('.addTask');
const todoInput = document.querySelector('.todoInput');
const todosList = document.querySelector('.todos')


addTaskButton.addEventListener('click', () => {
    if (todoInput.value == ""){
        alert("To Do Input Boş Bırakılamazz!")
        return;
    }

    const li = document.createElement("li");

    // görev butonu

    const span = document.createElement("span");
    span.innerText = todoInput.value;

    // tamamlandı butonu

    const doneBtn = document.createElement("button");
    doneBtn.innerText = "Tamamlandı";
    doneBtn.classList.add("doneBtn");

    // sil butonu

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Sil";
    deleteBtn.classList.add("deleteBtn");

    li.appendChild(span)
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    todosList.appendChild(li);


    todoInput.value = "";

    doneBtn.addEventListener("click", () =>{
        span.classList.toggle("completed")
    })

    deleteBtn.addEventListener("click", () =>{
        li.remove();
    })

})