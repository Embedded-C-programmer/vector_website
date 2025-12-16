// let slideIndex = 1;
// showSlides(slideIndex);

// // Auto slide
// setInterval(() => {
//   changeSlide(1);
// }, 3000);

// function changeSlide(n) {
//   showSlides(slideIndex += n);
// }

// function currentSlide(n) {
//   showSlides(slideIndex = n);
// }

// function showSlides(n) {
//   let i;
//   let slides = document.getElementsByClassName("slides");
//   let dots = document.getElementsByClassName("dot");

//   if (n > slides.length) {
//     slideIndex = 1;
//   }
//   if (n < 1) {
//     slideIndex = slides.length;
//   }

//   for (i = 0; i < slides.length; i++) {
//     slides[i].style.display = "none";
//   }

//   for (i = 0; i < dots.length; i++) {
//     dots[i].className = dots[i].className.replace(" active", "");
//   }

//   slides[slideIndex - 1].style.display = "block";
//   dots[slideIndex - 1].className += " active";
// }

// function enroll() {
//   window.location.href = "registration.html";
// }

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let slides = document.getElementsByClassName("slides");
  let dots = document.getElementsByClassName("dot");

  if (n > slides.length) slideIndex = 1;
  if (n < 1) slideIndex = slides.length;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[slideIndex - 1].style.display = "block";
  const caption = slides[slideIndex - 1].querySelector(".caption");
  caption.classList.remove("animate"); // reset
  void caption.offsetWidth;            // force reflow
  caption.classList.add("animate");    // animate again

  dots[slideIndex - 1].classList.add("active");
}

// Auto slide every 3 seconds
setInterval(() => {
  plusSlides(1);
}, 3000);

function enroll() {
  window.location.href = "registration.html";
}



document.addEventListener("DOMContentLoaded", () => {

  /* ===== AUTO CAROUSEL ===== */
  const carousel = document.querySelector(".carousel");
  let scrollAmount = 0;

  if (carousel) {
    setInterval(() => {
      scrollAmount += 240;
      if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
        scrollAmount = 0;
      }
      carousel.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }, 2500);
  }

  /* ===== SCROLL REVEAL ===== */
  const reveals = document.querySelectorAll(".reveal");
  window.addEventListener("scroll", () => {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  });

});

/* ===== MODAL ===== */
function openModal(title, desc) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDesc").innerText = desc;
  document.getElementById("courseModal").style.display = "block";
}

function closeModal() {
  document.getElementById("courseModal").style.display = "none";
}


document.querySelectorAll(".slides").forEach(slide => {
  const img = slide.querySelector("img");
  const bg = slide.querySelector(".bg-blur");
  bg.style.backgroundImage = `url(${img.src})`;
});
