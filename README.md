This project is a simplified version of the Waterlily user intake form system.
It collects demographic, health, and financial information from users, stores it securely in a MySQL database, and allows them to review their submissions.
Features
Authentication (Sign up, Log in with JWT)
Survey form with demographic, health, and financial fields
Data stored in MySQL database
Users can view their submitted surveys
React frontend with Tailwind styling

project-root/
│── backend/       # Node.js + Express + TypeScript + MySQL
│── frontend

Tech Stack
Frontend: React, Vite, TypeScript, Tailwind CSS
Backend: Node.js, Express, TypeScript
Database: MySQL
Auth: JWT (jsonwebtoken) + bcrypt

setup Instructions:
git clone https://github.com/your-username/waterlily-intake-form.git
cd waterlilly{folder name}

Backend Setup:
cd backend
npm init -y
npm install express cors jsonwebtoken bcrypt mysql2
npm install -D typescript ts-node-dev @types/node @types/express
npx tsc --
update ts.config.js file 
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "outDir": "./dist",
    "rootDir": "./src",
    "esModuleInterop": true,
    "strict": true
  }
}

Run backend:
npx ts-node src/index.ts

Front end setup:
npm create vite@latest frontend
npm install tailwindcss @tailwindcss/vite
Add the @tailwindcss/vite plugin to your Vite configuration.
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
})
@import "tailwindcss"(in your index.css file)

run frontend:
npm run dev

Data base Schema:
create table users(
id int auto_increment primary key,
email varchar(100) unique not null,
password varchar(255) not null);

create table surveys(
id int auto_increment primary key,
userId int not null,
name varchar(100),
age varchar(10),
gender varchar(20),
income varchar(20),
conditions text,
foreign key(userId) references users(id) on delete cascade);
