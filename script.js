let addEntryButton = document.getElementById("addEntry");
let noteContainer = document.getElementById("noteContainer");
let inputHeader = document.getElementById("header");
let inputJobs = document.getElementById("jobs");

addEntryButton.addEventListener("click", function(){
       let noteText = inputHeader.value;
    if (noteText === "") return;
    let jobsText = inputJobs.value;
    if (jobsText === "") return;

   
      let entryDiv = document.createElement("div");
      entryDiv.classList.add("single-div");


   let entryTitle = document.createElement("p");
   entryTitle.innerText = inputHeader.value;
    entryDiv.appendChild(entryTitle);

  
   let date = new Date();
   let formattedDate = date.toLocaleDateString("tr-TR", {
      day:"2-digit",
      month:"numeric",
      year:"numeric",
   })
   let entryDate = document.createElement("p");
   entryDate.innerText = formattedDate;
   entryDiv.appendChild(entryDate);

     let contentFlex = document.createElement("div");
     contentFlex.classList.add("content-flex");

   
    
      let entryContent = document.createElement("p");
      entryContent.innerText = inputJobs.value;
      contentFlex.appendChild(entryContent)
   

   
  
   

     let buttonsDiv = document.createElement("div");
     buttonsDiv.classList.add("buttons-div");

       let editBtn = document.createElement("button");
     editBtn.innerText = "Update";
    buttonsDiv.appendChild(editBtn);

     let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
    buttonsDiv.appendChild(deleteBtn)
   
    
  

    
        contentFlex.appendChild(buttonsDiv);         
 
     
        entryDiv.appendChild(contentFlex)

      
       noteContainer.appendChild(entryDiv) 

      
       inputHeader.value = "";
       inputJobs.value = "";

    deleteBtn.addEventListener("click", function(){
          noteContainer.removeChild(entryDiv)
    })

    editBtn.addEventListener("click", function(){
        inputJobs.value = entryContent.innerText;
        inputHeader.value = entryTitle.innerText;
        noteContainer.appendChild(entryDiv)
    })

})
