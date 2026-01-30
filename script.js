// form submiton 
async function submitContactForm(formData) {
  try {
    const response = await fetch('https://script.google.com/macros/s/AKfycbxjbl5v1anDTTV-CPLKEE4shqruV4wwZcNOcF0OTnLm9vNt06NPj3KOc_waD2_WoUAd/exec', {
      method: 'POST',
      body: new URLSearchParams(formData)
    });
    
    const result = await response.json();
    
    if (result.result === 'success') {
      console.log('Form submitted successfully');
      return { success: true, message: 'Thank you for your submission!' };
    } else {
      return { success: false, message: 'An error occurred' };
    }
  } catch (error) {
    console.error('Submission error:', error);
    return { success: false, message: 'Network error' };
  }
}

// Uptime Calculator
let startTime;

function startTimer() {
  startTime = Date.now();

  setInterval(calculateUptime, 1000);
}

function calculateUptime() {
  const now = Date.now();
  const diff = now - startTime;

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));


  const clockContainer=document.querySelector(".uptime-value")
  if (clockContainer) {
    clockContainer.textContent =
      `${hours}h ${minutes}m ${seconds}s`;
  }
}

window.addEventListener("load", startTimer);

// Glitch Effect on Mouse Move


// Smooth scroll for internal links (if you add navigation)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add subtle parallax effect on scroll
let ticking = false

function updateParallax() {
  const scrolled = window.pageYOffset
  const hero = document.querySelector(".hero")

  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.3}px)`
    hero.style.opacity = 1 - scrolled / 500
  }

  ticking = false
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(updateParallax)
    ticking = true
  }
})

// Add fade-in animation for sections
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
    }
  })
}, observerOptions)

// Observe all sections
document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] DOM Content Loaded - Initializing all functions")
  
  calculateUptime()
  setInterval(calculateUptime, 1000)
  loadBlogPosts()
  initContactForm()

  document.getElementById("year").textContent = new Date().getFullYear()

  const sections = document.querySelectorAll(".section")
  sections.forEach((section) => {
    observer.observe(section)
  })

  // Glitch effect on title
  const glitchTitle = document.querySelector(".glitch")
  if (glitchTitle) {
    glitchTitle.addEventListener("mouseover", () => {
      glitchTitle.style.animation = "glitch 0.3s infinite"
    })
    glitchTitle.addEventListener("mouseout", () => {
      glitchTitle.style.animation = ""
    })
  }
})

// Add typing effect to terminal text (optional enhancement)
function typeWriter(element, text, speed = 100) {
  let i = 0
  element.textContent = ""

  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
      setTimeout(type, speed)
    }
  }

  type()
}

//typing effect on page load
 document.addEventListener('DOMContentLoaded', () => {
     const terminalText = document.querySelector('.asalamoalikum');
     if (terminalText) {
         const originalText = 'Asalamoalikum,';
         typeWriter(terminalText, originalText, 150);
     }
 });

// ==================== CONTACT FORM HANDLING ====================

function initContactForm() {
  console.log("[v0] Initializing contact form")
  const form = document.getElementById("contactForm")
  if (!form) {
    console.log("[v0] Contact form not found")
    return
  }

  console.log("[v0] Contact form found - adding submit listener")
  form.addEventListener("submit", handleFormSubmit)

  // Add real-time validation
  const inputs = form.querySelectorAll(".form-input, .form-textarea")
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input))
    input.addEventListener("input", () => {
      // Clear error when user starts typing
      if (input.parentElement.classList.contains("error")) {
        clearFieldError(input)
      }
    })
  })
}

function validateField(input) {
  const { name, value } = input
  const errorElement = document.getElementById(`${name}Error`)
  let error = ""

  switch (name) {
    case "name":
      if (!value.trim()) {
        error = "Name is required"
      } else if (value.trim().length < 2) {
        error = "Name must be at least 2 characters"
      }
      break

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!value.trim()) {
        error = "Email is required"
      } else if (!emailRegex.test(value)) {
        error = "Please enter a valid email"
      }
      break

    case "subject":
      if (!value.trim()) {
        error = "Subject is required"
      } else if (value.trim().length < 3) {
        error = "Subject must be at least 3 characters"
      }
      break

    case "message":
      if (!value.trim()) {
        error = "Message is required"
      } else if (value.trim().length < 10) {
        error = "Message must be at least 10 characters"
      }
      break
  }

  if (error) {
    showFieldError(input, error, errorElement)
  } else {
    clearFieldError(input, errorElement)
  }

  return !error
}

function showFieldError(input, error, errorElement) {
  input.parentElement.classList.add("error")
  if (errorElement) {
    errorElement.textContent = error
    errorElement.classList.add("show")
  }
}

function clearFieldError(input, errorElement = null) {
  input.parentElement.classList.remove("error")
  const err = errorElement || document.getElementById(`${input.name}Error`)
  if (err) {
    err.textContent = ""
    err.classList.remove("show")
  }
}

function handleFormSubmit(e) {
  e.preventDefault()
  const form = e.target
  const inputs = form.querySelectorAll(".form-input, .form-textarea")
  const submitButton = form.querySelector(".form-submit")

  // Validate all fields before submission
  let isValid = true
  inputs.forEach((input) => {
    if (!validateField(input)) {
      isValid = false
    }
  })

  // If validation fails, prevent form submission
  if (!isValid) {
    showFormStatus("Please fix the errors above", "error")
    return
  }

  // Prepare form data
  const formData = new FormData(form)
  const data = Object.fromEntries(formData)

  console.log("[v0] Submitting form with data:", data)

  // Show loading state
  submitButton.disabled = true
  submitButton.querySelector(".submit-text").textContent = "Sending..."

  // Submit to Google Apps Script
  submitContactForm(data)
    .then((result) => {
      console.log("[v0] Form submission result:", result)
      if (result.success) {
        showFormStatus("Message sent successfully!", "success")
        form.reset()
        // Reset button after 3 seconds
        setTimeout(() => {
          submitButton.disabled = false
          submitButton.querySelector(".submit-text").textContent = "Send Message"
        }, 3000)
      } else {
        showFormStatus(result.message || "Failed to send message", "error")
        submitButton.disabled = false
        submitButton.querySelector(".submit-text").textContent = "Send Message"
      }
    })
    .catch((error) => {
      console.error("[v0] Form submission error:", error)
      showFormStatus("Network error. Please try again.", "error")
      submitButton.disabled = false
      submitButton.querySelector(".submit-text").textContent = "Send Message"
    })
}

function showFormStatus(message, type) {
  const statusElement = document.getElementById("formStatus")
  if (statusElement) {
    statusElement.textContent = message
    statusElement.className = `form-status ${type}`
  }
}

function loadBlogPosts() {
  console.log("[v0] Loading blog posts...")

  const blogList = document.getElementById("blog-list")
  if (!blogList) {
    console.log("[v0] Blog list element not found")
    return
  }

  // Check if blogPosts exists from blog-data.js
  if (typeof window.blogPosts === "undefined" || !window.blogPosts) {
    console.log("[v0] blogPosts not found in window object")
    return
  }

  console.log("[v0] Found", window.blogPosts.length, "blog posts")
  renderBlogPosts(window.blogPosts)
}

function renderBlogPosts(posts) {
  const blogList = document.getElementById("blog-list")
  blogList.innerHTML = ""

  const sortedPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date))

  console.log("[v0] Rendering", sortedPosts.length, "blog posts")

  sortedPosts.forEach((post) => {
    const blogItem = document.createElement("a")
    blogItem.href = `blog-post.html?id=${post.id}`
    blogItem.className = "blog-item"

    const blogTitle = document.createElement("span")
    blogTitle.className = "blog-title"
    blogTitle.textContent = post.title

    const blogDate = document.createElement("span")
    blogDate.className = "blog-date"
    blogDate.textContent = post.date

    blogItem.appendChild(blogTitle)
    blogItem.appendChild(blogDate)
    blogList.appendChild(blogItem)
  })

  console.log("[v0] Blog posts rendered successfully")
}
