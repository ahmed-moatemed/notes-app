
let Notes = JSON.parse(localStorage.getItem("notes"));

if (!Array.isArray(Notes)) {
  Notes = [];
}


const titleOfNoteCreate = document.querySelector(".title-note");
const contentOfNoteCreate = document.querySelector(".content-note");
const btnCreate = document.querySelector(".add-note");

let ListOfNotes = document.querySelector(".list-notes");

let editingId = null;

function updateBtnCreate() {
  if(editingId !== null){
    btnCreate.innerHTML = 'Update Note'
  }else{
    btnCreate.innerHTML = `
    <i class="fa-solid fa-plus"></i> Add Note
    `;
  }
}


function renderNotes() {
  if(Notes.length === 0){
    ListOfNotes.innerHTML = `
      <div class="note">
        <div class="title-and-icon">
          <div class="title">
            <h3 class="note-title">Mo3temed</h3>
          </div>
          <div class="icon">
            <i class="fa-solid fa-pen"></i>
            <i class="fa-solid fa-trash"></i>
          </div>
        </div>
        
        <p class="note-date">1/5/2026, 11:11:11 PM</p>
        <pre class="note-content">مرحبا بك ف تطبيقي</pre>
      </div>
    `;
  }else{
    ListOfNotes.innerHTML = '';
  }
  
  Notes.forEach(note => {
    const newNoteDiv = document.createElement("div");
    newNoteDiv.setAttribute("data-id", note.id);
    newNoteDiv.classList.add("note");
    newNoteDiv.innerHTML = `
        <div class="title-and-icon">
          <div class="title">
            <h3 class="note-title">${note.title}</h3>
          </div>
          <div class="icon">
            <i class="fa-solid fa-pen" data-id="${note.id}"></i>
            <i class="fa-solid fa-trash" data-id="${note.id}"></i>
          </div>
        </div>
        <p class="note-date">${note.date}</p>
        <pre class="note-content">${note.content}</pre>
      `;
      
    ListOfNotes.appendChild(newNoteDiv);
  });
};


btnCreate.addEventListener("click" , ()=>{
  if(editingId !== null){
    Notes.forEach(note => {
      if(note.id == editingId){
        if(titleOfNoteCreate.value == '' || contentOfNoteCreate.value == ''){
          alert("Please Fill Notes");
          return;
        }
        note.title = titleOfNoteCreate.value;
        note.content = contentOfNoteCreate.value;
      }
    })
    editingId = null;
    titleOfNoteCreate.value = '';
    contentOfNoteCreate.value = '';
    localStorage.setItem('notes', JSON.stringify(Notes));
    renderNotes();
    updateBtnCreate();
    return;
  }

  const title = titleOfNoteCreate.value;
  const content = contentOfNoteCreate.value;

  if(title == '' || content == ''){
    alert("Please Fill Notes");
    return;
  }

  const note = {
    id : Date.now(),
    date: new Date().toLocaleString(),
    title : title,
    content: content
  }

  Notes.push(note);
  localStorage.setItem('notes', JSON.stringify(Notes));

  titleOfNoteCreate.value = "";
  contentOfNoteCreate.value = '';

  renderNotes();

});


renderNotes();

ListOfNotes.addEventListener("click", e => {
  if(e.target.classList.contains("fa-trash")) {
    const id = Number(e.target.dataset.id);
    Notes = Notes.filter(note => note.id !== id);
    localStorage.setItem("notes", JSON.stringify(Notes));
    renderNotes();
  }

  if(e.target.classList.contains("fa-pen")){
    editingId = Number(e.target.dataset.id);
    updateBtnCreate();
    Notes.forEach(note => {
      if(note.id == editingId){
        titleOfNoteCreate.value = note.title;
        contentOfNoteCreate.value = note.content;
      }
    });
  }
})