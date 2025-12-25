// Load and display individual blog post
function loadBlogPost() {
  const urlParams = new URLSearchParams(window.location.search)
  const postId = urlParams.get("id")
  const blogContent = document.getElementById("blog-content")

  if (!postId) {
    showError("Blog post not found")
    return
  }

  // Check if blogPosts exists from blog-data.js
  if (typeof window.blogPosts === "undefined" || !window.blogPosts) {
    showError("Blog data not loaded")
    return
  }

  // Find the post by ID
  const post = window.blogPosts.find((p) => p.id === postId)

  if (!post) {
    showError("Blog post not found")
    return
  }

  // Update page title
  document.title = `${post.title} | Your Name`

  // Display the post content
  blogContent.innerHTML = post.content

  setTimeout(() => {
    blogContent.classList.add("loaded")
  }, 100)
}

function showError(message) {
  const blogContent = document.getElementById("blog-content")
  blogContent.innerHTML = `
    <div class="error-message">
      <h2>Oops!</h2>
      <p>${message}</p>
      <p><a href="index.html#blog">← Go back to blog list</a></p>
    </div>
  `
  blogContent.classList.add("loaded")
}

// Load post on page load
document.addEventListener("DOMContentLoaded", () => {
  const yearElement = document.getElementById("year")
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear()
  }

  loadBlogPost()
})
