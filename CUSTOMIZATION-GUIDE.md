# Website Customization Guide

A complete guide to help you customize your developer portfolio website. This guide covers everything from changing your personal info to adding projects, blogs, and customizing the design.

---

## Table of Contents

1. [File Structure Overview](#file-structure-overview)
2. [Changing Personal Information](#changing-personal-information)
3. [Adding New Projects](#adding-new-projects)
4. [Adding New Blog Posts](#adding-new-blog-posts)
5. [Customizing Skills](#customizing-skills)
6. [Updating Contact Information](#updating-contact-information)
7. [Customizing Colors & Design](#customizing-colors--design)
8. [Adding New Sections](#adding-new-sections)

---

## File Structure Overview

Your website has these main files:

```
├── index.html          # Main page - contains all sections
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
├── blog-data.js        # Your blog posts data (ADD BLOGS HERE)
├── blog-post.html      # Template for individual blog posts
├── blog-post.js        # Logic for loading blog posts
└── blog-styles.css     # Styling for blog post pages
```

---

## Changing Personal Information

### Step 1: Open `index.html`

Find the **Hero Section** (around line 15-30):

```html
<!-- CHANGE THESE TO YOUR INFO -->
<h1 class="main-title">Your Name</h1>           <!-- Your actual name -->
<p class="role">Full Stack Developer</p>         <!-- Your job title/role -->
<p class="bio">Crafting interfaces...</p>        <!-- Your short bio (2-3 sentences) -->
```

### Step 2: Update the Status

Find the status bar:
```html
<div class="status-bar">
    <span class="status-dot"></span>
    <span class="status-text">Available for work</span>  <!-- Change status -->
</div>
```

Options you might use:
- "Available for work"
- "Currently employed"
- "Open to opportunities"
- "Freelancing"

### Step 3: Update Page Title

Find the `<title>` tag in the `<head>`:
```html
<title>Your Name | Developer Portfolio</title>
```

---

## Adding New Projects

### Location: `index.html` - Projects Section

Find the section with `id="projects"` and look for `<div class="project-list">`.

### Template for Adding a New Project:

Copy this template and paste it inside `<div class="project-list">`:

```html
<div class="project-item">
    <div class="project-meta">
        <h3 class="project-title">YOUR PROJECT NAME</h3>
        <span class="project-arrow">→</span>
    </div>
    <p class="project-description">
        Write 1-2 sentences describing what the project does.
    </p>
    <div class="project-tech">
        <span class="tech-tag">Technology 1</span>
        <span class="tech-tag">Technology 2</span>
        <span class="tech-tag">Technology 3</span>
    </div>
</div>
```

### Example - Adding a Weather App Project:

```html
<div class="project-item">
    <div class="project-meta">
        <h3 class="project-title">Weather Dashboard</h3>
        <span class="project-arrow">→</span>
    </div>
    <p class="project-description">
        A real-time weather application that shows current conditions and 
        5-day forecasts. Features location search and beautiful visualizations.
    </p>
    <div class="project-tech">
        <span class="tech-tag">JavaScript</span>
        <span class="tech-tag">Weather API</span>
        <span class="tech-tag">CSS Grid</span>
    </div>
</div>
```

### Adding a Link to Your Project:

If you want the project to be clickable, wrap it in an anchor tag:

```html
<a href="https://github.com/yourusername/project" target="_blank" style="text-decoration: none;">
    <div class="project-item">
        <!-- ... project content ... -->
    </div>
</a>
```

---

## Adding New Blog Posts

### Location: `blog-data.js`

This is where ALL your blog posts are stored. The blogs load dynamically from this file.

### Template for Adding a New Blog:

Open `blog-data.js` and add a new object to the array:

```javascript
window.blogPosts = [
  // ADD YOUR NEW BLOG POST HERE (at the top for newest first)
  {
    id: "your-blog-url-slug",           // URL-friendly ID (no spaces, use hyphens)
    title: "Your Blog Title Here",       // Display title
    date: "2024-02-15",                  // Date in YYYY-MM-DD format
    excerpt: "A short preview of your blog post (1-2 sentences).",
    content: `
      <h2>Your Blog Title Here</h2>
      <p class="blog-meta">Published on February 15, 2024</p>
      
      <p>Your first paragraph goes here. Write your introduction.</p>
      
      <h3>Subheading 1</h3>
      <p>More content here...</p>
      
      <h3>Subheading 2</h3>
      <p>Even more content...</p>
      
      <ul>
        <li>Bullet point 1</li>
        <li>Bullet point 2</li>
        <li>Bullet point 3</li>
      </ul>
      
      <h3>Conclusion</h3>
      <p>Your closing thoughts...</p>
    `,
  },
  
  // ... existing blog posts below ...
];
```

### Complete Example - Adding a New Blog:

```javascript
{
  id: "getting-started-with-git",
  title: "Getting Started with Git: A Beginner's Guide",
  date: "2024-02-20",
  excerpt: "Learn the essential Git commands every developer needs to know.",
  content: `
    <h2>Getting Started with Git: A Beginner's Guide</h2>
    <p class="blog-meta">Published on February 20, 2024</p>
    
    <p>Git is the most popular version control system in the world. 
    If you're a developer, learning Git is essential.</p>
    
    <h3>What is Git?</h3>
    <p>Git tracks changes in your code over time. Think of it as a 
    time machine for your projects.</p>
    
    <h3>Essential Commands</h3>
    <pre><code>git init          # Start a new repository
git add .         # Stage all changes
git commit -m ""  # Save changes
git push          # Upload to remote</code></pre>
    
    <h3>Tips for Beginners</h3>
    <ul>
      <li>Commit often with clear messages</li>
      <li>Use branches for new features</li>
      <li>Pull before you push</li>
    </ul>
    
    <p>Happy coding!</p>
  `,
},
```

### HTML Tags You Can Use in Blog Content:

| Tag | Purpose | Example |
|-----|---------|---------|
| `<h2>` | Main title | `<h2>Title</h2>` |
| `<h3>` | Subheadings | `<h3>Section</h3>` |
| `<p>` | Paragraphs | `<p>Text here</p>` |
| `<ul><li>` | Bullet lists | `<ul><li>Item</li></ul>` |
| `<ol><li>` | Numbered lists | `<ol><li>First</li></ol>` |
| `<pre><code>` | Code blocks | `<pre><code>code</code></pre>` |
| `<strong>` | Bold text | `<strong>bold</strong>` |
| `<em>` | Italic text | `<em>italic</em>` |
| `<a href="">` | Links | `<a href="url">link</a>` |

---

## Customizing Skills

### Location: `index.html` - Skills Section

Find the `<div class="skill-grid">` section:

```html
<div class="skill-grid">
    <!-- Each skill is a skill-item -->
    <div class="skill-item">
        <div class="skill-name">Frontend</div>
        <div class="skill-desc">React, Vue, Vanilla JS</div>
    </div>
    <!-- Add more skill-items here -->
</div>
```

### Adding a New Skill:

```html
<div class="skill-item">
    <div class="skill-name">DevOps</div>
    <div class="skill-desc">Docker, AWS, CI/CD</div>
</div>
```

---

## Updating Contact Information

### Location: `index.html` - Contact Section

Find the `<div class="contact-methods">` section:

```html
<a href="mailto:your@email.com" class="contact-method">
    <span class="contact-label">Mail</span>
    <span class="contact-value">your@email.com</span>
</a>
```

### Update Each Contact Method:

1. **Email:** Change `mailto:your@email.com` and the display text
2. **GitHub:** Change the href to your GitHub profile
3. **LinkedIn:** Change the href to your LinkedIn profile
4. **Twitter:** Change the href to your Twitter profile

### Adding a New Contact Method:

```html
<a href="https://discord.gg/yourserver" class="contact-method">
    <span class="contact-label">Discord</span>
    <span class="contact-value">YourUsername#1234</span>
</a>
```

---

## Customizing Colors & Design

### Location: `styles.css` - CSS Variables

At the top of `styles.css`, find the `:root` section:

```css
:root {
  --bg-primary: #0f0f0f;       /* Main background (dark) */
  --bg-secondary: #1a1a1a;     /* Card backgrounds */
  --text-primary: #e8e8e8;     /* Main text color */
  --text-secondary: #888888;   /* Secondary text */
  --text-muted: #555555;       /* Muted/faded text */
  --accent: #3b82f6;           /* Accent color (blue) */
  --accent-light: #60a5fa;     /* Light accent */
  --border: rgba(255,255,255,0.1);  /* Border color */
  --grid-color: rgba(59,130,246,0.1); /* Background grid */
}
```

### Common Color Changes:

**Change Accent to Green:**
```css
--accent: #10b981;
--accent-light: #34d399;
--grid-color: rgba(16, 185, 129, 0.1);
```

**Change Accent to Purple:**
```css
--accent: #8b5cf6;
--accent-light: #a78bfa;
--grid-color: rgba(139, 92, 246, 0.1);
```

**Change Accent to Orange:**
```css
--accent: #f97316;
--accent-light: #fb923c;
--grid-color: rgba(249, 115, 22, 0.1);
```

**Light Mode (if you want):**
```css
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f5f5f5;
  --text-primary: #1a1a1a;
  --text-secondary: #666666;
  --text-muted: #999999;
  --accent: #3b82f6;
  --accent-light: #2563eb;
  --border: rgba(0, 0, 0, 0.1);
  --grid-color: rgba(59, 130, 246, 0.05);
}
```

---

## Adding New Sections

### Template for a New Section:

Add this in `index.html` before the `<footer>`:

```html
<section class="section" id="your-section-id">
    <h2 class="section-heading">Section Title</h2>
    
    <!-- Your content here -->
    <div class="about-content">
        <p>Your content goes here...</p>
    </div>
</section>
```

### Example - Adding an Experience Section:

```html
<section class="section" id="experience">
    <h2 class="section-heading">Experience</h2>
    
    <div class="project-list">
        <div class="project-item">
            <div class="project-meta">
                <h3 class="project-title">Senior Developer @ Company</h3>
                <span class="project-arrow">2022 - Present</span>
            </div>
            <p class="project-description">
                Led a team of 5 developers building enterprise applications.
                Improved system performance by 40%.
            </p>
        </div>
        
        <div class="project-item">
            <div class="project-meta">
                <h3 class="project-title">Junior Developer @ Startup</h3>
                <span class="project-arrow">2020 - 2022</span>
            </div>
            <p class="project-description">
                Built MVPs and prototypes. Learned fast in a startup environment.
            </p>
        </div>
    </div>
</section>
```

Don't forget to add a navigation link in the hero:

```html
<div class="quick-links">
    <!-- ... existing links ... -->
    <a href="#experience" class="quick-link">Experience</a>
</div>
```

---

## Quick Reference Checklist

When setting up your website, update these things:

- [ ] Your name in `<h1 class="main-title">`
- [ ] Your role/title in `<p class="role">`
- [ ] Your bio in `<p class="bio">`
- [ ] Page title in `<title>` tag
- [ ] Your skills in the skill-grid
- [ ] Add your real projects
- [ ] Update contact links (email, GitHub, LinkedIn, Twitter)
- [ ] Add your first blog post in `blog-data.js`
- [ ] Choose your accent color in `styles.css`

---

## Need Help?

If something doesn't work:

1. **Check for typos** - HTML/CSS is sensitive to syntax
2. **Check your browser console** - Press F12 and look for red errors
3. **Validate your HTML** - Make sure all tags are properly closed
4. **Clear browser cache** - Ctrl+Shift+R to hard refresh

Happy customizing!
