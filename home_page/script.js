// Import jQuery or declare the $ variable before using it
const $ = window.jQuery

if (window.screen.width <= 1130) {
  function removeall() {
    $(".cir_border").css("border", "none")
  }
  $("#sec").on("click", () => {
    removeall()
    $("#sec").css("border", "2px solid whitesmoke")
    $("#sec").css("border-radius", "20px")
  })
  $("#pri").on("click", () => {
    removeall()
    $("#pri").css("border", "2px solid whitesmoke")
    $("#pri").css("border-radius", "20px")
  })
  $("#tri").on("click", () => {
    removeall()
    $("#tri").css("border", "2px solid whitesmoke")
    $("#tri").css("border-radius", "20px")
  })
  $("#quad").on("click", () => {
    removeall()
    $("#quad").css("border", "2px solid whitesmoke")
    $("#quad").css("border-radius", "20px")
  })
  $("#quint").on("click", () => {
    removeall()
    $("#quint").css("border", "2px solid whitesmoke")
    $("#quint").css("border-radius", "20px")
  })
  $("#hex").on("click", () => {
    removeall()
    $("#hex").css("border", "2px solid whitesmoke")
    $("#hex").css("border-radius", "20px")
  })
  $("#hept").on("click", () => {
    removeall()
    $("#hept").css("border", "2px solid whitesmoke")
    $("#hept").css("border-radius", "20px")
  })
}

function addScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in")
      }
    })
  }, observerOptions)

  // Observe sections for scroll animations
  const sectionsToAnimate = document.querySelectorAll("#tours, #contact")
  sectionsToAnimate.forEach((section) => {
    observer.observe(section)
  })
}

function enhanceSearchBar() {
  const searchInput = document.querySelector(".search-input")
  const searchBtn = document.querySelector(".search-btn")

  if (searchInput) {
    // Add typing effect
    searchInput.addEventListener("input", function () {
      if (this.value.length > 0) {
        this.style.borderColor = "#ffff00"
        this.style.boxShadow = "0 0 15px rgba(255, 255, 0, 0.4)"
      } else {
        this.style.borderColor = "white"
        this.style.boxShadow = "none"
      }
    })

    // Add focus animations
    searchInput.addEventListener("focus", function () {
      this.parentElement.style.transform = "translateY(-2px) scale(1.02)"
    })

    searchInput.addEventListener("blur", function () {
      this.parentElement.style.transform = "translateY(0) scale(1)"
    })
  }

  if (searchBtn) {
    searchBtn.addEventListener("click", function (e) {
      e.preventDefault()
      // Add click animation
      this.style.transform = "rotate(720deg) scale(1.3)"
      setTimeout(() => {
        this.style.transform = "rotate(0deg) scale(1)"
      }, 600)
    })
  }
}

function enhanceFormAnimations() {
  const formInputs = document.querySelectorAll(".crow-in input, .ccol-left select, .ccol-left textarea")
  const submitBtn = document.querySelector(".crow-s")

  formInputs.forEach((input) => {
    input.addEventListener("focus", function () {
      this.style.transform = "translateY(-4px) scale(1.02)"
      this.style.borderColor = "rgba(255, 255, 255, 0.8)"
    })

    input.addEventListener("blur", function () {
      this.style.transform = "translateY(0) scale(1)"
      if (this.value === "") {
        this.style.borderColor = "rgba(255, 255, 255, 0.25)"
      }
    })

    input.addEventListener("input", function () {
      if (this.value.length > 0) {
        this.style.borderColor = "rgba(255, 255, 255, 0.9)"
        this.style.boxShadow = "0 0 25px rgba(255, 255, 255, 0.2)"
      } else {
        this.style.borderColor = "rgba(255, 255, 255, 0.25)"
        this.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)"
      }
    })
  })

  if (submitBtn) {
    submitBtn.addEventListener("click", function (e) {
      e.preventDefault()
      this.style.transform = "scale(0.95)"
      this.innerHTML = "Processing..."
      this.style.background = "linear-gradient(135deg, #e8e8e8 0%, #d4d4d4 50%, #c0c0c0 100%)"

      setTimeout(() => {
        this.style.transform = "scale(1.05)"
        this.innerHTML = "Message Sent!"
        this.style.background = "linear-gradient(135deg, #e8f5e8 0%, #d4f4d4 50%, #c0f0c0 100%)"
        this.style.color = "#2d5a2d"
      }, 1500)

      setTimeout(() => {
        this.innerHTML = "Submit"
        this.style.background = "linear-gradient(135deg, #ffffff 0%, #f8f8f8 50%, #e8e8e8 100%)"
        this.style.color = "#2c2c2c"
        this.style.transform = "scale(1)"
      }, 4000)
    })
  }
}

function enhanceNavAnimations() {
  const navLinks = document.querySelectorAll(".cir_border")

  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) scale(1.05)"
    })

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })

    link.addEventListener("click", function () {
      // Add click ripple effect
      const ripple = document.createElement("span")
      ripple.style.position = "absolute"
      ripple.style.borderRadius = "50%"
      ripple.style.background = "rgba(255, 255, 0, 0.6)"
      ripple.style.transform = "scale(0)"
      ripple.style.animation = "ripple 0.6s linear"
      ripple.style.left = "50%"
      ripple.style.top = "50%"
      ripple.style.width = "20px"
      ripple.style.height = "20px"
      ripple.style.marginLeft = "-10px"
      ripple.style.marginTop = "-10px"

      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })
}

function enhanceArrowNavigation() {
  const upButton = document.getElementById('upbtn');
  
  if (upButton) {
    // Remove the existing onclick attribute
    upButton.removeAttribute('onclick');
    
    // Add click event listener
    upButton.addEventListener('click', function(e) {
      e.preventDefault();
      
      console.log('Up arrow clicked!'); // Debug log
      
      // Scroll to home section
      const homeSection = document.getElementById('home');
      
      if (homeSection) {
        console.log('Home section found:', homeSection); // Debug log
        
        // Smooth scroll to home
        homeSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start',
          inline: 'nearest'
        });
      } else {
        console.log('Home section not found!'); // Debug log
        // Fallback - just scroll to top
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      }
      
      // Update active navigation
      const navLinks = document.querySelectorAll('.nav-links li a');
      navLinks.forEach(link => link.classList.remove('active'));
      const homeNavLink = document.getElementById('pri');
      if (homeNavLink) {
        homeNavLink.classList.add('active');
      }
      
      // Optional: Add visual feedback
      this.style.transform = 'scale(0.9) rotate(360deg)';
      setTimeout(() => {
        this.style.transform = 'scale(1) rotate(0deg)';
      }, 300);
    });
    
    // Add hover effect
    upButton.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-3px) scale(1.1)';
      this.style.transition = 'transform 0.3s ease';
    });
    
    upButton.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  } else {
    console.log('Up button not found!'); // Debug log
  }
}

document.addEventListener("DOMContentLoaded", () => {
  addScrollAnimations()
  enhanceSearchBar()
  enhanceFormAnimations()
  enhanceNavAnimations()
  enhanceArrowNavigation()
})

const style = document.createElement("style")
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`
document.head.appendChild(style)

$("#about").on("mouseover", () => {
  introAboutLogoTransition()
})

$("input").on("change", () => {
  $("body").toggleClass("blue")
})

// Light/Dark toggle
const checkbox = document.getElementById("checkbox")

function introAboutLogoTransition() {
  $("#about-quad").css("top", "70%")
  $("#about-quad").css("opacity", "1")
}

function checkDarkMode() {
  if (
    localStorage.getItem("tourism_website_darkmode") !== null &&
    localStorage.getItem("tourism_website_darkmode") === "true"
  ) {
    document.body.classList.add("dark")
    checkbox.checked = true
  }
}
checkDarkMode()

checkbox.addEventListener("change", () => {
  document.body.classList.toggle("dark")
  document.body.classList.contains("dark")
    ? localStorage.setItem("tourism_website_darkmode", true)
    : localStorage.setItem("tourism_website_darkmode", false)
})

// scroll button

const mybutton = document.getElementById("upbtn")

window.onscroll = () => {
  scrollFunction()
}

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    mybutton.style.display = "block"
  } else {
    mybutton.style.display = "none"
  }
}
function topFunction() {
  document.body.scrollTop = 0
  document.documentElement.scrollTop = 0
}

// Update Navbar While Scrolling
function updateNav() {
  const sections = document.querySelectorAll("section")
  const navLinks = document.querySelectorAll(".nav-links li a")

  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect()

    if (window.screen.width <= 425) {
      if (rect.top <= 1300) {
        navLinks.forEach((navLink) => {
          navLink.classList.remove("active")
        })
        navLinks[index].classList.add("active")
      }
    } else if (425 <= window.screen.width <= 768) {
      if (rect.top <= 1250) {
        navLinks.forEach((navLink) => {
          navLink.classList.remove("active")
        })
        navLinks[index].classList.add("active")
      }
    } else {
      if (rect.top <= 1000) {
        navLinks.forEach((navLink) => {
          navLink.classList.remove("active")
        })
        navLinks[index].classList.add("active")
      }
    }
  })
}

window.addEventListener("scroll", updateNav)