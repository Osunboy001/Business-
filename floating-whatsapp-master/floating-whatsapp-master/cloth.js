const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");
  const navlink = document.querySelectorAll('.nav a')
const buttonn = document.querySelector('.scrollup')

hamburger.addEventListener("click", () => {
  console.log('working good')
  nav.classList.toggle("active");
});

for(let navlinked of navlink) {
  const remove = navlinked 
  remove.addEventListener('click',() => {
nav.classList.remove('active')
  })
}
// Scroll animation
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});


//CONTACT FORM

document.getElementById('contactform').addEventListener('submit', (e)=> {
e.preventDefault()
const name = document.getElementById('name').value
const email = document.getElementById('email').value
const message = document.getElementById('message').value

const sellerEmail = 'rebeccaogunlowo99@gmail.com'
const subject = encodeURIComponent(`Message from ${name}`)
const body = encodeURIComponent(`Name: ${name}\n Email: ${email}\n\nMessage:\n${message}`)


window.location.href = `mailto:${sellerEmail}?suject=${subject}&body=${body}`;
console.log('working')
})



// SCROLUP SETUP




  buttonn.addEventListener('click', () => {
  document.documentElement.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
  console.log('cracy')
})



// FAG SECTION SET ON
const fagquestion = document.querySelectorAll('.fagquestion')

fagquestion.forEach(question => {
  question.addEventListener('click',() => {
fagquestion.forEach(item => {
  if(item !== question) {
  item.classList.remove('active')
  item.nextElementSibling.style.maxHeight = null
  }
  console.log('letsee')
})
question.classList.toggle('active')

const answer = question.nextElementSibling

if(answer.style.maxHeight) {
  answer.style.maxHeight = null
}
else {
  answer.style.maxHeight = answer.scrollHeight + 'px'
}
  })
})