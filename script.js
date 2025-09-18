// Typing effect for the subtitle
const typedText = document.getElementById('typed-text');
const textArray = ['Web Developer', 'Mobile Developer', 'UI/UX Designer'];
let textIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textIndex].length) {
        typedText.textContent += textArray[textIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, 150);
    } else {
        setTimeout(erase, 2000);
    }
}

function erase() {
    if (charIndex > 0) {
        typedText.textContent = textArray[textIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, 100);
    } else {
        textIndex++;
        if (textIndex >= textArray.length) textIndex = 0;
        setTimeout(type, 500);
    }
}

document.addEventListener('DOMContentLoaded', type);

// Chat icon function (basic toggle example)
function toggleChat() {
    alert('Chatbox toggled!');
}

// Select the service section
const serviceSection = document.getElementById('servicesSection');

// Add hover event to the entire section
serviceSection.addEventListener('mouseenter', () => {
    serviceSection.classList.add('hovered'); // Add the hover effect class
});

// Remove hover effect when mouse leaves
serviceSection.addEventListener('mouseleave', () => {
    serviceSection.classList.remove('hovered'); // Remove the hover effect class
});


window.onload = function () {
    const progressBars = document.querySelectorAll('.progress-bar');

    progressBars.forEach(bar => {
        const target = bar.getAttribute('data-percentage');
        const progress = bar.querySelector('.progress');
        const percentageText = bar.querySelector('.percentage');

        // Set the width immediately to trigger CSS animation
        progress.style.width = target + '%';
        percentageText.textContent = target + '%';
    });
};


// // Wait for the page to fully load
// window.onload = function () {
// // Get all progress bars
// const progressBars = document.querySelectorAll('.progress-bar');

// progressBars.forEach(bar => {
//     const target = parseInt(bar.getAttribute('data-percentage')); // Get target percentage
//     const progress = bar.querySelector('.progress'); // Progress fill element
//     const percentageText = bar.querySelector('.percentage'); // Text element

//         let count = 0;

// // Animate using setInterval
//   let interval = setInterval(() => {
// if (count <= target) {
//     progress.style.width = count + '%'; // Increase the width
//     percentageText.textContent = count + '%'; // Update text
//     count++;
//     } else {
//            clearInterval(interval); // Stop when target is reached
//                     }
//                 }, 30); // Adjust speed here (smaller = faster)
//             });
//         };

document.querySelectorAll('.portfolio-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        if (index === 0) {
            window.open('https://4tosnapp.netlify.app/#', '_blank');
        } else if (index === 1) {
            window.open('https://mygraduation.netlify.app/', '_blank');
        } else if (index === 2) {
            window.open('https://planetinfo.netlify.app/', '_blank');
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
  });

  document.querySelectorAll(".hidden").forEach((el) => observer.observe(el));
});



document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".education-card");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  });

  cards.forEach(card => {
    card.classList.add("fade-hidden");
    observer.observe(card);
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".testimonial-card");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        observer.unobserve(entry.target);
      }
    });
  });

  cards.forEach(card => {
    card.classList.add("fade-hidden");
    observer.observe(card);
  });
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Message sent successfully! (Dummy feedback)");
});
