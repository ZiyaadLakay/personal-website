# Content Management

This folder contains all the editable content for your portfolio website.

## 📝 Editing Content

All your website content is centralized in `content.ts`. Simply edit this file to update:

- **Personal Information** - Name, email, bio, social links
- **Projects** - Add, remove, or modify projects
- **Skills** - Update your tech stack
- **About Section** - Change your highlights and description
- **Contact & Footer** - Update headings and text

## 🚀 How to Add/Edit Projects

In `content.ts`, find the `projects.items` array:

```typescript
{
  title: "Your Project Name",
  description: "A brief description of what this project does",
  tags: ["React", "Node.js", "PostgreSQL"],  // Technologies used
  github: "https://github.com/yourusername/project",
  demo: "https://yourproject.vercel.app",  // Optional - set to undefined if no demo
  image: "/images/projects/your-screenshot.png",  // Optional - set to undefined if no image
  color: "from-violet-500 to-fuchsia-500"  // Tailwind gradient colors (used if no image)
}
```

### Adding Project Screenshots

1. **Save your screenshot** to `public/images/projects/`
   - Supported formats: `.jpg`, `.png`, `.webp`, `.gif`
   - Recommended size: 800x600px or 1200x800px
   - Example: `public/images/projects/my-project.png`

2. **Reference in content.ts**:
   ```typescript
   image: "/images/projects/my-project.png"
   ```

3. **No screenshot?** Set `image: undefined` to use gradient background instead

### Available Color Options (for projects without images):
- `"from-violet-500 to-fuchsia-500"` - Purple/Pink
- `"from-cyan-500 to-blue-500"` - Blue
- `"from-emerald-500 to-teal-500"` - Green
- `"from-orange-500 to-red-500"` - Orange/Red
- `"from-pink-500 to-rose-500"` - Pink
- `"from-indigo-500 to-purple-500"` - Indigo/Purple

## 🛠️ How to Add/Edit Skills

Find the `skills.categories` array and add/remove skills:

```typescript
{
  category: "Your Category",
  skills: ["Skill 1", "Skill 2", "Skill 3"]
}
```

## 💼 How to Add/Edit Experience

Find the `experience.timeline` array to manage your professional experience:

```typescript
{
  company: "Company Name",
  companyUrl: "https://company-website.com", // Optional - makes company name clickable
  role: "Your Position",
  period: "2023 - Present",  // or "2021 - 2023"
  location: "City, Country",
  description: "Brief description of your role and responsibilities",
  technologies: ["Tech1", "Tech2", "Tech3"],
  achievements: [  // Optional
    "Achievement 1",
    "Achievement 2",
    "Achievement 3"
  ]
}
```

**Tips:**
- List experiences in reverse chronological order (newest first)
- Include education (use "BSc Computer Science" in role for automatic icon)
- Keep descriptions concise but informative
- Add `companyUrl` to make company names clickable with external link icon
- `achievements` array is optional - remove if not needed

## 📧 Update Contact Info

Edit the `personalInfo` and `socialLinks` objects:

```typescript
export const personalInfo = {
  email: "your@email.com",
  // ... other fields
};

export const socialLinks = {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  email: "mailto:your@email.com",
};
```

## 💡 Tips

- After making changes, the dev server will auto-reload
- Keep descriptions concise and engaging
- Use consistent formatting for social links
- Test your changes locally before deploying

