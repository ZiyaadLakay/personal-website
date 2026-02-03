# Adding Images to Your Portfolio

## Project Screenshots

### Step 1: Prepare Your Screenshots

- **Recommended dimensions**: 800x600px or 1200x800px
- **Formats**: PNG, JPG, WEBP, or GIF
- **File size**: Keep under 500KB for fast loading
- **Quality**: Use high-quality screenshots that showcase your project

### Step 2: Save Images

Place your screenshots in the `public/images/projects/` folder:

```
public/
  images/
    projects/
      smartbrain.png
      starwars-api.png
      your-project.png
```

### Step 3: Reference in Content

Edit `src/data/content.ts` and add the `image` field:

```typescript
{
  title: "My Project",
  description: "...",
  tags: ["React", "Node.js"],
  github: "https://github.com/...",
  demo: "https://...",
  image: "/images/projects/your-project.png", // Add this line!
  color: "from-violet-500 to-fuchsia-500"
}
```

### Step 4: Test Locally

Run `npm run dev` and check that your images load correctly.

## Tips for Great Screenshots

### Taking Screenshots

1. **Full page**: Capture the entire application or key features
2. **Clean state**: Remove test data, use realistic content
3. **Highlight features**: Show the most impressive parts
4. **Multiple views**: Consider showing different pages/states

### Optimizing Images

```bash
# Install imagemagick (if not already installed)
# Ubuntu/Debian:
sudo apt install imagemagick

# macOS:
brew install imagemagick

# Resize image to 1200px width (maintains aspect ratio)
convert input.png -resize 1200x output.png

# Compress image
convert input.png -quality 85 output.jpg
```

### Online Tools

- [TinyPNG](https://tinypng.com/) - Compress PNG/JPG images
- [Squoosh](https://squoosh.app/) - Advanced image compression
- [Resize Image](https://resizeimage.net/) - Quick resizing

## Fallback Behavior

If no image is provided (`image: undefined`), the project card will use:
- Animated gradient background (using the `color` field)
- Floating particle effects
- Same styling as before

This gives you flexibility - some projects can have screenshots while others use gradients!

