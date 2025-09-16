// Authentication Modal Functions
function openSignInModal() {
  document.getElementById("signInModal").style.display = "block"
  document.body.style.overflow = "hidden" // Prevent background scrolling
}

function openSignUpModal() {
  document.getElementById("signUpModal").style.display = "block"
  document.body.style.overflow = "hidden" // Prevent background scrolling
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none"
  document.body.style.overflow = "auto" // Restore scrolling
}

function switchToSignUp() {
  closeModal("signInModal")
  openSignUpModal()
}

function switchToSignIn() {
  closeModal("signUpModal")
  openSignInModal()
}

window.onclick = (event) => {
  const signInModal = document.getElementById("signInModal")
  const signUpModal = document.getElementById("signUpModal")

  // Close modal when clicking on the background (not the content)
  if (event.target === signInModal) {
    closeModal("signInModal")
  }
  if (event.target === signUpModal) {
    closeModal("signUpModal")
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Get modal elements
  const signInModal = document.getElementById("signInModal")
  const signUpModal = document.getElementById("signUpModal")

  // Add click listeners to modal backgrounds
  if (signInModal) {
    signInModal.addEventListener("click", (e) => {
      if (e.target === signInModal) {
        closeModal("signInModal")
      }
    })
  }

  if (signUpModal) {
    signUpModal.addEventListener("click", (e) => {
      if (e.target === signUpModal) {
        closeModal("signUpModal")
      }
    })
  }

  // Prevent modal content clicks from closing the modal
  const modalContents = document.querySelectorAll(".modal-content")
  modalContents.forEach((content) => {
    content.addEventListener("click", (e) => {
      e.stopPropagation()
    })
  })
})

// Close modal with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal("signInModal")
    closeModal("signUpModal")
  }
})

// Form validation and submission
document.addEventListener("DOMContentLoaded", () => {
  // Sign In Form Handler
  const signInForm = document.querySelector("#signInModal .auth-form")
  if (signInForm) {
    signInForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const email = document.getElementById("signInEmail").value
      const password = document.getElementById("signInPassword").value

      if (email && password) {
        // Add your sign-in logic here
        alert("Sign in successful!")
        closeModal("signInModal")
      } else {
        alert("Please fill in all fields")
      }
    })
  }

  // Sign Up Form Handler
  const signUpForm = document.querySelector("#signUpModal .auth-form")
  if (signUpForm) {
    signUpForm.addEventListener("submit", (e) => {
      e.preventDefault()

      const name = document.getElementById("signUpName").value
      const email = document.getElementById("signUpEmail").value
      const password = document.getElementById("signUpPassword").value
      const confirmPassword = document.getElementById("confirmPassword").value

      if (name && email && password && confirmPassword) {
        if (password === confirmPassword) {
          // Add your sign-up logic here
          alert("Account created successfully!")
          closeModal("signUpModal")
        } else {
          alert("Passwords do not match")
        }
      } else {
        alert("Please fill in all fields")
      }
    })
  }
})