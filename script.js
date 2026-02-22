// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";

    if(name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(pattern)) {
        document.getElementById("emailError").innerText = "Enter valid email";
        valid = false;
    }

    if(message === "") {
        document.getElementById("messageError").innerText = "Message cannot be empty";
        valid = false;
    }

    if(valid) {
        alert("Form submitted successfully!");
        document.getElementById("contactForm").reset();
    }
});

// Task Manager
function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value.trim();

    if(value === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        ${value}
        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function deleteTask(btn) {
    btn.parentElement.remove();
}