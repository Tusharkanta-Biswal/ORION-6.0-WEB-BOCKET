// const image = document.getElementById('image')
// ! Attribute manipulation
// ? getAttribute()
// console.log(image.getAttribute('src'));
// console.log(image.getAttribute('height'));
// const image = document.getAttribute('src')

//? setAttribute()
// image.setAttribute('class', 'ThisIsImage class1 class2');
// image.setAttribute('src', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60');
// image.style.border = "10px solid red";
// image.style.width = "300px";

// const heading = document.querySelector(".heading");
// heading.style.color = "blue";
// heading.style.fontSize = "50px";
// heading.style.backgroundColor = "yellow";

// heading.innerHTML = "<h2>This is a heading</h2>";
// heading.innerText = "This is a heading";
// heading.textContent = "This is Updated heading";


//!Insert a new element
// ?Create Element()
const paragraph = document.createElement('p')
paragraph.textContent = 'This is a new paragraph'
paragraph.style.fontSize = '30px'
paragraph.style.color = 'red'

// console.log(paragraph);

const box = document.getElementById('box')
// ?append()
// box.append(paragraph)

// ?prepend()
// box.prepend(paragraph)

// ?before()
// box.before(paragraph)

// ?after()
// box.before(paragraph)
// headings.after(paragraph)

//! Remove an element
// heading.remove()

//! Prompt()
// let name = prompt("Enter your name")

//! Alert()
// alert('Warning')