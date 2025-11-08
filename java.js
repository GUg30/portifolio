const checkbox = document.querySelector('#sis')
checkbox.addEventListener('change',()=>{
    document.documentElement.setAttribute('data-theme',
        checkbox.checked ? "dark" : "light-mode"
    )
})




let mod = document.getElementById("check")
let modal = document.getElementById("projetoid")
function modal2(){

    if (mod.checked){
        console.log("aaaa")
        modal.style.zIndex = 99
    }
        
    else 
    {
        console.log("bbbb")
        modal.style.zIndex = -99
    }
    
}


const slider = document.querySelectorAll('.sl2');
const btnPrev = document.getElementById('contatoBT1');
const btnNext = document.getElementById('contatoBT2');

let currentSlide = 0;

function hideSlider() {
  slider.forEach(item => item.classList.remove('on'))
}

function showSlider() {
  slider[currentSlide].classList.add('on')
}

function nextSlider() {
  hideSlider()
  if(currentSlide === slider.length -1) {
    currentSlide = 0
  } else {
    currentSlide++
  }
  showSlider()
}

function prevSlider() {
  hideSlider()
  if(currentSlide === 0) {
    currentSlide = slider.length -1
  } else {
    currentSlide--
  }
  showSlider()
}

btnNext.addEventListener('click', nextSlider)
btnPrev.addEventListener('click', prevSlider)






const openButtons = document.querySelectorAll('.op-modal');
const closeButtons = document.querySelectorAll('.close-modal');


openButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        const modalId = button.getAttribute('data-modal');

       
        const modal = document.getElementById(modalId);

        
        modal.showModal();
    });
});

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        
        const modalId = button.getAttribute('data-modal');

        
        const modal = document.getElementById(modalId);

       
        modal.close();
    });
});