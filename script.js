let addForm = document.querySelector("#addForm");
let overlay = document.querySelector("#overlay");
let closeForm = document.querySelector("#closeForm");

// Image URL field
const imageField = document.querySelector("#image");

// Full Name field
const nameField = document.querySelector("#name");

// Home Town field
const townField = document.querySelector("#town");

// Purpose field
const purposeField = document.querySelector("#purpose");

const allPriorityRadios = document.querySelectorAll('input[name="priority"]');
const allFormInputs = document.querySelectorAll("#callForm input");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentIndex = 0;

const cardWrapper = document.getElementById("cardWrapper");
const upArrow = document.getElementById("upArrow");
const downArrow = document.getElementById("downArrow");

function saveToLocalStorage(obj) {
    tasks.push(obj);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayCard() {
    if (tasks.length === 0) return; // Keep default HTML if no tasks

    // Ensure index bounds for looping around
    if (currentIndex < 0) currentIndex = tasks.length - 1;
    if (currentIndex >= tasks.length) currentIndex = 0;

    // Clear wrapper and append the card at the current index
    cardWrapper.innerHTML = "";
    const newCard = createCard(tasks[currentIndex]);
    cardWrapper.appendChild(newCard);
}

// Initial display on page load
displayCard();

upArrow.addEventListener("click", () => {
    if (tasks.length > 0) {
        currentIndex--;
        displayCard();
    }
});

downArrow.addEventListener("click", () => {
    if (tasks.length > 0) {
        currentIndex++;
        displayCard();
    }
});

addForm.addEventListener("click", function(){
    overlay.classList.add("active"); 
});

closeForm.addEventListener("click", function(){
    overlay.classList.remove("active");
});

const callForm = document.querySelector("#callForm");

callForm.addEventListener("submit", function (evt) {
    evt.preventDefault();
    
    // Check if a priority radio button is selected
    const selectedPriority = document.querySelector('input[name="priority"]:checked');

    // Validate that all fields have non-empty values
    if (
        imageField.value.trim() !== "" && 
        nameField.value.trim() !== "" &&
        townField.value.trim() !== "" &&
        purposeField.value.trim() !== "" &&
        selectedPriority
    ) {
        console.log("Form validated successfully!");
        
        const newData = {
            image: imageField.value.trim(),
            name: nameField.value.trim(),
            town: townField.value.trim(),
            purpose: purposeField.value.trim(),
            priority: selectedPriority.value
        };

        saveToLocalStorage(newData);
        
        // Automatically jump to and display the newly added card (at the end of the "stack")
        currentIndex = tasks.length - 1;
        displayCard();
        
        // Close the overlay and reset form
        overlay.classList.remove("active");
        callForm.reset();
    } else {
        alert("Please fill in all the required fields.");
    }
});

const colorsContainer = document.querySelector(".right-colors");

colorsContainer.addEventListener("click", function(e) {
    // Check if the clicked element is one of the color dots
    if (e.target.classList.contains("color")) {
        const activeCard = document.querySelector("#cardWrapper .card");
        
        if (activeCard) {
            // Get the background color of the dot that was clicked
            const selectedColor = window.getComputedStyle(e.target).backgroundColor;
            
            // Apply it to the card
            activeCard.style.background = selectedColor;
            
            // Save the color to the current task in local storage so it persists!
            if (tasks.length > 0) {
                tasks[currentIndex].bgColor = selectedColor;
                localStorage.setItem("tasks", JSON.stringify(tasks));
            }
        }
    }
});

function createCard(obj) {
    // Main card container
    const card = document.createElement("div");
    card.classList.add("card");
    
    // Restore the saved background color if it exists
    if (obj.bgColor) {
        card.style.background = obj.bgColor;
    }

    // Profile Image
    const img = document.createElement("img");
    img.src = obj.image;
    img.alt = "profile";

    // Name Heading
    const h2 = document.createElement("h2");
    h2.textContent = obj.name;

    // Info Container
    const info = document.createElement("div");
    info.classList.add("info");

    // Labels Container
    const labelDiv = document.createElement("div");
    labelDiv.classList.add("label");
    
    const pHomeTownLabel = document.createElement("p");
    pHomeTownLabel.textContent = "Home Town";
    
    const pPurposeLabel = document.createElement("p");
    pPurposeLabel.textContent = "Purpose";
    
    labelDiv.appendChild(pHomeTownLabel);
    labelDiv.appendChild(pPurposeLabel);

    // Values Container
    const valueDiv = document.createElement("div");
    valueDiv.classList.add("value");
    
    const pHomeTownValue = document.createElement("p");
    pHomeTownValue.textContent = obj.town;
    
    const pPurposeValue = document.createElement("p");
    pPurposeValue.textContent = obj.purpose;
    
    valueDiv.appendChild(pHomeTownValue);
    valueDiv.appendChild(pPurposeValue);

    // Append labels and values to info container
    info.appendChild(labelDiv);
    info.appendChild(valueDiv);

    // Buttons Container
    const cardButtons = document.createElement("div");
    cardButtons.classList.add("card-buttons");

    // Call Button
    const callBtn = document.createElement("button");
    callBtn.classList.add("call-btn");
    callBtn.innerHTML = '<i class="fa-solid fa-phone"></i> Call';

    // Message Button
    const msgBtn = document.createElement("button");
    msgBtn.classList.add("msg-btn");
    msgBtn.textContent = "Message";

    cardButtons.appendChild(callBtn);
    cardButtons.appendChild(msgBtn);

    // Append all pieces to the main card
    card.appendChild(img);
    card.appendChild(h2);
    card.appendChild(info);
    card.appendChild(cardButtons);

    return card;
}
