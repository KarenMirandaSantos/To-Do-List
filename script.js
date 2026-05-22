let quest = [];

const questInput = document.getElementById('questInput');

const questList = document.getElementById('questList');

const progresso = document.getElementById('Progresso');

const numeros = document.getElementById('numeros');

document
.getElementById("newQuest")
.addEventListener('click', function(e){

    e.preventDefault();

    addQuest();
});

function addQuest(){

    const text = questInput.value.trim();

    if(text === "") return;

    quest.push({

        text: text,

        completed: false
    });

    questInput.value = "";

    updateQuestList();
}

function updateQuestList(){

    questList.innerHTML = "";

    quest.forEach((q, index) => {

        const li = document.createElement("li");

        li.innerHTML = `

            <div class="quest-item ${q.completed ? "completed" : ""}">

                <div class="quest">

                    <input 
                        type="checkbox"
                        class="checkbox"
                        ${q.completed ? "checked" : ""}
                    >

                    <p>${q.text}</p>

                </div>

                <div class="icons">

                    <button class="edit-btn">
                        ✏️
                    </button>

                    <button class="delete-btn">
                        🗑️
                    </button>

                </div>

            </div>

        `;

        const checkbox = li.querySelector(".checkbox");

        const editBtn = li.querySelector(".edit-btn");

        const deleteBtn = li.querySelector(".delete-btn");

        checkbox.addEventListener("change", () => {

            q.completed = checkbox.checked;

            updateQuestList();
        });

        editBtn.addEventListener("click", () => {

            editQuest(index);
        });

        deleteBtn.addEventListener("click", () => {

            deleteQuest(index);
        });

        questList.appendChild(li);
    });

    updateProgress();
}

function deleteQuest(index){

    quest.splice(index, 1);

    updateQuestList();
}

function editQuest(index){

    const newText = prompt(
        "Edit your quest:",
        quest[index].text
    );

    if(newText !== null && newText.trim() !== ""){

        quest[index].text = newText;

        updateQuestList();
    }
}

function updateProgress(){

    const completed = quest.filter(q => q.completed).length;

    const total = quest.length;

    const percent = total === 0
        ? 0
        : (completed / total) * 100;

    progresso.style.width = `${percent}%`;

    numeros.innerText = `${completed} / ${total}`;
}