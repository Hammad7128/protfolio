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
document.addEventListener("DOMContentLoaded", () => {
  calculateUptime()
  setInterval(calculateUptime, 1000)
  loadBlogPosts() // Load blog posts dynamically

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
  calculateUptime()
  setInterval(calculateUptime, 1000)
  loadBlogPosts()

  document.getElementById("year").textContent = new Date().getFullYear()

  const sections = document.querySelectorAll(".section")
  sections.forEach((section) => {
    observer.observe(section)
  })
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
