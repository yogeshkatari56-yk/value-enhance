# Quick Start - PropValue in VS Code

## Step 1: Open Project in VS Code
```bash
code .
```

## Step 2: Install Dependencies
Open terminal in VS Code and run:
```bash
npm install
```
Wait for all packages to install (this may take 2-3 minutes).

## Step 3: Set Up Database

### Option A: Using Local PostgreSQL
If you have PostgreSQL installed locally:
```bash
createdb propvalue
```

Create `.env` file in root directory:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/propvalue
NODE_ENV=development
```
(Replace `password` with your PostgreSQL password)

### Option B: Using Docker (Easier)
If you have Docker installed:
```bash
docker run --name propvalue-db \
  -e POSTGRES_USER=user \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=propvalue \
  -p 5432:5432 \
  -d postgres:15
```

Create `.env` file in root directory:
```
DATABASE_URL=postgresql://user:password@localhost:5432/propvalue
NODE_ENV=development
```

## Step 4: Initialize Database
In VS Code terminal:
```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

## Step 5: Seed Sample Data
```bash
npm run seed
```

## Step 6: Start Development Server
```bash
npm run dev
```

You'll see:
```
1:35:02 PM [express] serving on port 5000
```

## Step 7: Open in Browser
- Frontend: **http://localhost:5173**
- Backend API: **http://localhost:5000/api**

## Done! 🎉
The application is now running. You can:
- Visit homepage and explore
- Fill out property evaluation form
- View recommendations
- Check admin dashboard
- Browse property listings

## Stop the Server
Press `Ctrl+C` in the terminal.

## Troubleshooting

### Port 5000 Already in Use?
```bash
lsof -i :5000
kill -9 <PID>
```

### Database Connection Error?
1. Check if PostgreSQL is running
2. Verify `.env` file has correct DATABASE_URL
3. Try connecting: `psql propvalue`

### Module Not Found Error?
```bash
rm -rf node_modules
npm install
npm run dev
```

### Changes Not Showing?
Press `Ctrl+Shift+R` to hard refresh browser.

---

**All set! Start coding.** 🚀
