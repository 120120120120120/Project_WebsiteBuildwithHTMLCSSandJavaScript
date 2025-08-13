const accordionButtons = document.querySelectorAll('.accordion-button');


accordionButtons.forEach(button => {
    button.addEventListener('click', function () {
        this.classList.toggle('active');

        const content = this.nextElementSibling;

        if (content.style.display === "block") {
            content.style.display = "none";
        } else {
            content.style.display = "block";
        }
    });
});


const navMenuElement = document.getElementById("navMenu")

const navBtnElement = document.getElementById("navBtn")

function toggleNavMenu() {
    navMenuElement.classList.toggle('active')
}

navBtnElement.addEventListener('click',toggleNavMenu)

const homeNavLink = document.getElementById("homeNavLink");
homeNavLink.addEventListener('click', toggleNavMenu);


const navLinks = document.getElementsByTagName('li');

var loopVariable;
for(loopVariable = 0; loopVariable < navLinks.length; loopVariable++) { 
    navLinks[loopVariable].addEventListener('click', toggleNavMenu);
    console.log(loopVariable);
}