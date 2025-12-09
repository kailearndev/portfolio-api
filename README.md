# Sơ đồ kiến trúc hệ thống

┌──────────────────────────────────────────┐
│ Client (Frontend) │
│ - HTML / CSS / React / Static files │
│ - Gọi API qua fetch/axios │
└──────────────────────────────────────────┘
│
▼ HTTP Requests
┌──────────────────────────────────────────┐
│ Express.js (TypeScript) │
│------------------------------------------│
│ Routes (Controllers) │
│ - /projects │
│ - /contact │
│ │
│ Services / Business Logic │
│ - Validate input │
│ - Gọi repository │
│ │
│ Repository Layer (SQLite Access) │
│ - projectRepository.ts │
│ - userRepository.ts │
│ │
│ DB Wrapper │
│ - better-sqlite3 / sqlite3 driver │
└──────────────────────────────────────────┘
│
▼
┌──────────────────────────────────────────┐
│ SQLite Database │
│------------------------------------------│
│ Tables: │
│ projects (id, title, desc, link, …) │
│ skills (id, name, level, …) │
│ messages (id, name, email, content…) │
└──────────────────────────────────────────┘

# Thư mục dự án

src/
├─ app.ts
├─ server.ts
├─ routes/
│ ├─ project.routes.ts
│ └─ contact.routes.ts
├─ controllers/
│ ├─ project.controller.ts
│ └─ contact.controller.ts
├─ services/
│ └─ project.service.ts
├─ repositories/
│ └─ project.repo.ts
├─ db/
│ ├─ index.ts
│ └─ migrations.sql
├─ types/
│ └─ project.d.ts
//

# Cấu trúc bảng cơ sở dữ liệu (migrations.sql)

CREATE TABLE projects (
id INTEGER PRIMARY KEY AUTOINCREMENT,
title TEXT NOT NULL,
description TEXT,
image TEXT,
github TEXT,
demo TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
level TEXT
);

CREATE TABLE messages (
id INTEGER PRIMARY KEY AUTOINCREMENT,
name TEXT,
email TEXT,
content TEXT,
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

# Cách chạy dự án
# portfolio-api
# portfolio-api
