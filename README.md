
  # Revamp Personal Website

  This is a code bundle for Revamp Personal Website. The original project is available at https://www.figma.com/design/iFeD17e7BP7m4huX5MjzJQ/Revamp-Personal-Website.

  ## Running the code

  ### Local Development (without Docker)

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## Editing Content

  All website content (projects, skills, personal info, etc.) is managed in a single file:

  **`src/data/content.ts`**

  Edit this file to:
  - Add/remove/edit projects
  - Update your skills and experience
  - Change personal information
  - Modify social links
  - Manage your professional timeline

  See `src/data/README.md` for detailed instructions.

  ## Docker Setup

  To run the app with Docker (with hot-reload):

  ```bash
  docker-compose up
  ```

  The app will be available at `http://localhost:3000`

  To stop the container:

  ```bash
  docker-compose down
  ```
  