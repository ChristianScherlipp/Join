# Join
 
Join is a Kanban-based task manager built with Angular and Supabase. Tasks can be created, assigned to contacts, prioritized and moved across the board via drag and drop.
 
## Features
 
- **Login & Sign up** – user accounts via Supabase Auth, plus a guest login
- **Summary** – overview of all tasks per status, urgent tasks and the next deadline, with a personal greeting
- **Board** – Kanban board with the columns *To do*, *In progress*, *Await feedback* and *Done*, drag and drop (Angular CDK) and task search
- **Add Task** – create tasks with title, description, due date, priority (low / medium / urgent), category (User Story / Technical Task), assigned contacts and subtasks
- **Task details** – view, edit and delete tasks in a dialog
- **Contacts** – create, edit and delete contacts with colored initial avatars
- **Light / Dark theme** – the selected theme is saved in the browser
- **Responsive design** for desktop and mobile
- Help, Legal Notice and Privacy Policy pages
 
## Tech Stack
 
- [Angular](https://angular.dev/) 22 (standalone components, signals)
- [Angular CDK](https://material.angular.dev/cdk/drag-drop/overview) for drag and drop
- [Supabase](https://supabase.com/) (Auth + PostgreSQL, tables `task` and `contacts`)
- TypeScript, SCSS
- Prettier
 
## Getting Started
 
### Requirements
 
- Node.js and npm
- Angular CLI (`npm install -g @angular/cli`)
 
### Installation
 
```bash
git clone https://github.com/ChristianScherlipp/Join.git
cd Join
npm install
```
 
### Supabase configuration
 
The Supabase connection is set in `src/enviroments/enviroments.ts`:
 
```ts
export const environment = {
  production: false,
  supabaseUrl: 'YOUR_SUPABASE_URL',
  supabaseKey: 'YOUR_SUPABASE_PUBLISHABLE_KEY'
};
```
 
### Development server
 
```bash
ng serve
```
 
Open `http://localhost:4200/` in the browser. The app redirects to the login page.
 
### Build
 
```bash
ng build
```
 
The build output is stored in `dist/join/`.
 
## Project Structure
 
```
src/
├── app/
│   ├── components/
│   │   ├── content-add-task/   # Add task page and dialog
│   │   ├── content-board/      # Kanban board and task cards
│   │   ├── content-contacts/   # Contact list, details, add/edit dialogs
│   │   ├── content-login/      # Login and sign up
│   │   ├── content-summary/    # Summary page
│   │   ├── content-tasks/      # Task detail and edit dialogs
│   │   ├── content-help/ content-legal/ content-privacy/
│   │   ├── elements/           # Reusable UI elements (buttons, dropdowns, subtasks, ...)
│   │   ├── header/
│   │   └── nav-bar/
│   ├── interfaces/             # Task and user interfaces
│   ├── services/               # Supabase, tasks, contacts, auth guard, theme
│   └── app.routes.ts
├── enviroments/                # Supabase configuration
public/
├── assets/                     # Icons, favicons, fonts
└── styles/                     # SCSS variables, mixins, theme
```
 
## Team
 
- Anastasiia Preuß
- Christian Scherlipp
- Cristian Jaraba
- Kevin Pomian
