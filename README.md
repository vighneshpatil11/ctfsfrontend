# Frontend Showcase Website

A premium, modern developer-oriented gallery to showcase your frontend projects. Designed with a dark theme, sleek animations, and a focus on UX.

## 🚀 Live Demo
Once hosted on GitHub Pages, your link will be: `https://<your-username>.github.io/<repo-name>/`

## 🛠️ How to Add Your Projects

Adding projects is extremely simple. You don't need to touch the HTML or CSS.

1. Open the [projects.js](file:///d:/frontned/projects.js) file.
2. Add a new object to the `projects` array using the following schema:

```javascript
{
    id: 1, // Unique number
    title: "Project Name",
    description: "A short summary of what this project is about.",
    category: "Websites", // Choose from: 'CTF & Cybersecurity', 'Websites', 'Dashboards', 'Portfolios', 'Experiments'
    image: "path/to/screenshot.jpg", // Local image or URL
    liveUrl: "https://your-live-link.com",
    githubUrl: "https://github.com/your-repo", // Optional
    featured: true // Set to true to add a 'Featured' badge
}
```

3. Save the file and refresh your browser. The website will automatically update the grid and category filters.

## 📁 Project Structure

- `index.html`: Main structure of the showcase.
- `style.css`: Premium dark theme styles and animations.
- `script.js`: Dynamic rendering, filtering logic, and scroll effects.
- `projects.js`: Your data source (This is the only file you need to edit regularly).

## 🎨 Customization

### Change Colors
You can easily change the primary and secondary colors by modifying the CSS variables in [style.css](file:///d:/frontned/style.css):

```css
:root {
    --primary: #8b5cf6; /* Main accent color (Purple) */
    --secondary: #06b6d4; /* Second accent color (Cyan) */
}
```

### Change Typography
The project uses **Inter** for body text and **Sora** for headings. You can update these in the `<link>` tag in `index.html`.

## 📦 Deployment to GitHub Pages

1. Create a new repository on GitHub.
2. Push all files to the `main` branch.
3. Go to **Settings > Pages**.
4. Select `main` branch and `/ (root)` folder.
5. Click **Save**.

---
*Created by Frontend Showcase Agent.*
