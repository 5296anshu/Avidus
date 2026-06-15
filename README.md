# Avidus

A simple role-based task management app with admin and user access.

## Project structure

- `backend/` - Node.js + Express API
- `frontend/` - React app with Tailwind CSS

## Setup

1. Install dependencies

```bash
cd C:\Users\pramo\OneDrive\Desktop\anshu\Avidus
npm install
cd backend
npm install
cd ../frontend
npm install
```

2. Create a `.env` file in `backend/` with:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/avidus
JWT_SECRET=your_jwt_secret
PORT=5000
```

3. Start the app

```bash
cd C:\Users\pramo\OneDrive\Desktop\anshu\Avidus
npm run dev
```

The backend runs on `http://localhost:5000` and the frontend runs on the React dev server.

## App flow

- `/signup` - register as `Admin` or `User`
- `/login` - login page
- `/` - dashboard for authenticated users
- `/tasks` - task list and task creation
- `/users` - admin-only user management
- `/logs` - admin-only activity logs

## Git workflow

Use this branch for your feature work.

```bash
git checkout -b feature/role-based-auth
git add .
git commit -m "Add role-based auth, signup page, and README"
git push origin feature/role-based-auth
```

Then open a Pull Request from `feature/role-based-auth` into your main branch.

## Notes

- Admins can view/update/delete any user or task.
- Users can only manage their own tasks.
- Activity logs track login, task, and user actions.
