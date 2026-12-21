const input=document.getElementById("noteInput");
const addButton=document.getElementById("add");
const container=document.getElementById("noteContainer");
addButton.addEventListener("click",function() {
    const noteInput = input.value;
    if (noteInput.trim() === "") {
    alert("Please write a note");
    return;
}
const div = document.createElement("div");
    div.classList.add("note-card");
    div.textContent= noteInput;

const button=document.createElement("button");
    button.textContent = "Delete";
    div.appendChild(button);
    button.addEventListener("click", function() {
    div.remove();
});
    container.appendChild(div);
    input.value = "";
});