document.addEventListener("DOMContentLoaded", () => {

  const navToggle = document.querySelector(".nav-toggle")
  const navMenu = document.querySelector(".nav-menu")
  const hamburger = document.querySelector(".hamburger")

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active")


      if (navMenu.classList.contains("active")) {
        hamburger.style.backgroundColor = "transparent"
        hamburger.style.transform = "rotate(45deg)"
      } else {
        hamburger.style.backgroundColor = ""
        hamburger.style.transform = ""
      }
    })


    const navLinks = navMenu.querySelectorAll(".nav-link")
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active")
        hamburger.style.backgroundColor = ""
        hamburger.style.transform = ""
      })
    })


    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        navMenu.classList.remove("active")
        hamburger.style.backgroundColor = ""
        hamburger.style.transform = ""
      }
    })
  }

  const header = document.querySelector(".header")
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset


    if (currentScroll > 10) {
      header.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1)"
    } else {
      header.style.boxShadow = "0 1px 2px rgba(0, 0, 0, 0.05)"
    }

    lastScroll = currentScroll
  })

  const anchorLinks = document.querySelectorAll('a[href^="#"]')

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href")

      if (href === "#") return

      const target = document.querySelector(href)

      if (target) {
        e.preventDefault()

        const headerHeight = header.offsetHeight
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  const contactForm = document.getElementById("contactForm")
  const successMessage = document.getElementById("successMessage")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()


      clearErrors()


      const name = document.getElementById("name")
      const email = document.getElementById("email")
      const phone = document.getElementById("phone")
      const subject = document.getElementById("subject")
      const message = document.getElementById("message")

      let isValid = true

      if (!name.value.trim()) {
        showError("name", "Please enter your full name")
        isValid = false
      } else if (name.value.trim().length < 2) {
        showError("name", "Name must be at least 2 characters")
        isValid = false
      }

      if (!email.value.trim()) {
        showError("email", "Please enter your email address")
        isValid = false
      } else if (!isValidEmail(email.value)) {
        showError("email", "Please enter a valid email address")
        isValid = false
      }


      if (!phone.value.trim()) {
        showError("phone", "Please enter your phone number")
        isValid = false
      } else if (!isValidPhone(phone.value)) {
        showError("phone", "Please enter a valid phone number")
        isValid = false
      }


      if (!subject.value) {
        showError("subject", "Please select a subject")
        isValid = false
      }


      if (!message.value.trim()) {
        showError("message", "Please enter your message")
        isValid = false
      } else if (message.value.trim().length < 10) {
        showError("message", "Message must be at least 10 characters")
        isValid = false
      }


      if (isValid) {


        contactForm.style.display = "none"
        successMessage.style.display = "block"


        successMessage.scrollIntoView({ behavior: "smooth", block: "center" })


        contactForm.reset()


        setTimeout(() => {
          successMessage.style.display = "none"
          contactForm.style.display = "block"
        }, 5000)
      }
    })

    const formInputs = contactForm.querySelectorAll("input, select, textarea")
    formInputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })


      input.addEventListener("input", function () {
        clearFieldError(this.id)
      })
    })
  }



  /**
   * Show error message for a field
   * @param {string} fieldId - The ID of the field
   * @param {string} message - The error message to display
   */
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId)
    const errorElement = document.getElementById(fieldId + "Error")

    if (field) {
      field.classList.add("error")
    }

    if (errorElement) {
      errorElement.textContent = message
    }
  }

  /**
   * Clear error for a specific field
   * @param {string} fieldId - The ID of the field
   */
  function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId)
    const errorElement = document.getElementById(fieldId + "Error")

    if (field) {
      field.classList.remove("error")
    }

    if (errorElement) {
      errorElement.textContent = ""
    }
  }


  function clearErrors() {
    const errorMessages = document.querySelectorAll(".error-message")
    const errorFields = document.querySelectorAll(".error")

    errorMessages.forEach((el) => {
      el.textContent = ""
    })

    errorFields.forEach((el) => {
      el.classList.remove("error")
    })
  }

  /**
   * Validate email format
   * @param {string} email - The email address to validate
   * @returns {boolean} - True if valid, false otherwise
   */
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  /**
   * Validate phone number format
   * @param {string} phone - The phone number to validate
   * @returns {boolean} - True if valid, false otherwise
   */
  function isValidPhone(phone) {
    // Allow digits, spaces, dashes, plus sign, and parentheses
    // Minimum 7 digits
    const cleanPhone = phone.replace(/[\s\-$$$$+]/g, "")
    return /^\d{7,15}$/.test(cleanPhone)
  }

  /**
   * Validate individual field on blur
   * @param {HTMLElement} field - The field element to validate
   */
  function validateField(field) {
    const fieldId = field.id
    const value = field.value

    // Clear previous error
    clearFieldError(fieldId)

    switch (fieldId) {
      case "name":
        if (value.trim() && value.trim().length < 2) {
          showError(fieldId, "Name must be at least 2 characters")
        }
        break
      case "email":
        if (value.trim() && !isValidEmail(value)) {
          showError(fieldId, "Please enter a valid email address")
        }
        break
      case "phone":
        if (value.trim() && !isValidPhone(value)) {
          showError(fieldId, "Please enter a valid phone number")
        }
        break
      case "message":
        if (value.trim() && value.trim().length < 10) {
          showError(fieldId, "Message must be at least 10 characters")
        }
        break
    }
  }

  // ========================================
  // Animation on Scroll (Simple)
  // ========================================
  const animateElements = document.querySelectorAll(
    ".highlight-card, .service-card, .about-card, .reason-card, .product-category",
  )

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  animateElements.forEach((element) => {
    element.style.opacity = "0"
    element.style.transform = "translateY(20px)"
    element.style.transition = "opacity 0.5s ease, transform 0.5s ease"
    observer.observe(element)
  })
})
