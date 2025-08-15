# 📝 Task Management System

Aplikasi fullstack task management yang dibangun dengan Next.js + TypeScript, Tailwind CSS, SQLite, dan Prisma ORM. Menggunakan Atomic Design Pattern untuk struktur komponen yang terorganisir.

## 🚀 Features

- ✅ CRUD Operations - Create, Read, Update, Delete tasks
- 🏷️ Categories & Priorities - Organize tasks with categories and priority levels
- 🔍 Advanced Filtering - Filter by category, priority, status, and search
- 📊 Dashboard Statistics - View task statistics and progress
- 📱 Responsive Design - Works on desktop, tablet, and mobile
- 🎨 Modern UI - Clean interface with Tailwind CSS
- 🧩 Atomic Design - Well-organized component structure

## 🛠️ Tech Stack

- Frontend: Next.js 14, TypeScript, Tailwind CSS
- Backend: Next.js API Routes
- Database: SQLite with Prisma ORM
- Architecture: Atomic Design Pattern


## 🚀 Quick Start

### 1. Clone & Install
```bash
# Clone repository
git clone https://github.com/Kaikaikaiaiaaijxiosgxchg/task-management-fullstack.git
cd task-management-fullstack

# Install dependencies
npm install
```

### 2. Environment Setup
```bash
# Copy environment file
cp .env.example .env

# The .env file should contain:
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Database Setup
```bash
# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Seed database with sample data
npm run db:seed
```

### 4. Run Application
```bash
# Start development server
npm run dev

## 📋 Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server

# Database
npm run db:push          # Push schema changes
npm run db:seed          # Seed database
npm run db:studio        # Open Prisma Studio
npm run db:reset         # Reset & reseed database

# Code Quality
npm run lint             # Run ESLint
```

## 🎨 Atomic Design Structure

### Atoms (Basic Elements)
- `Button` - Reusable button component with variants
- `Input` - Text input with different types
- `Badge` - Status badges with color variants
- `Select` - Dropdown select component
- `Card` - Container component

### Molecules (Component Combinations)
- `TaskCard` - Individual task display
- `TaskForm` - Form for adding/editing tasks
- `FilterBar` - Filter and search controls
- `StatCard` - Statistics display card

### Organism (Complex Components)
- `TaskList` - List of task cards
- `Dashboard` - Statistics overview
- `Header` - Application header

### Templates (Page Layouts)
- `Layout` - Main application layout

## 🗃️ Database Schema

### Task
- `id` - Auto-increment primary key
- `title` - Task title (required)
- `description` - Optional task description
- `completed` - Boolean completion status
- `priority` - Enum: LOW, MEDIUM, HIGH, URGENT
- `dueDate` - Optional due date
- `categoryId` - Foreign key to Category
- `createdAt` - Timestamp
- `updatedAt` - Timestamp

### Category
- `id` - Auto-increment primary key
- `name` - Category name (unique)
- `color` - Hex color code for UI

## 🔧 API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks (with filtering)
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/[id]` - Update task
- `DELETE /api/tasks/[id]` - Delete task

### Categories
- `GET /api/categories` - Get all categories

### Statistics
- `GET /api/stats` - Get task statistics
