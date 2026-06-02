function showMessage(){

    alert("Welcome to TechNova!");
}

function sendMessage(){


    let name =
        document.getElementById("name").value;


    let email =
        document.getElementById("email").value;


    let message =
        document.getElementById("message").value;


    let result =
        document.getElementById("result");



    if(name==="" || email==="" || message===""){

        result.innerHTML =
            "Please fill all fields.";

        result.style.color="red";
    }



    else{

        result.innerHTML =
            "Message sent successfully!";

        result.style.color="green";


        document.getElementById("name").value="";
        document.getElementById("email").value="";
        document.getElementById("message").value="";
    }

}

// Typewriter effect for hero h1
const typewriterElement = document.querySelector('.typewriter');
const text = typewriterElement.textContent;
typewriterElement.textContent = '';
let i = 0;

function typeWriter() {
    if (i < text.length) {
        typewriterElement.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100); // Adjust speed here
    }
}
typeWriter();

// Scroll-triggered animations for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('.about-section, .services-section, .contact-section').forEach(section => {
    observer.observe(section);
});

// Add CSS class for animation (ensure this is in style.css)
document.addEventListener('DOMContentLoaded', () => {
    // Any additional setup if needed
});