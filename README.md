# React Admin Dashboard

A full-stack administration dashboard built with **React**, **Vite**, and **Material UI**, backed by a **Laravel REST API**. The application provides authenticated access to dashboard pages for managing users and viewing business-style analytics, tables, charts, calendars, and forms.

## Overview

The frontend is a single-page React application with client-side routing and a protected application layout. Users authenticate through the Laravel API using Laravel Sanctum bearer tokens. The interface uses Material UI and includes data visualizations, data grids, and calendar views.

## Features

### Dashboard and analytics
- Dashboard overview with summary cards and data visualizations.
- Bar, line, and pie chart pages.
- Geographic data visualization.
- Dashboard statistics endpoint in the backend.

### User and data management
- User registration and login.
- Protected routes for authenticated users.
- User listing and CRUD API endpoints.
- Team and contacts pages.
- Invoice and form pages.
- Calendar and FAQ pages.
- Not-found page for unmatched routes.

### UI and navigation
- Responsive dashboard layout with top bar and side navigation.
- Material UI component system and icons.
- Light and dark theme selection.
- React Router navigation.
- Form handling with React Hook Form.

## Technology Stack

| Area | Technologies |
| --- | --- |
| Frontend | React 18, JavaScript |
| Build tool | Vite 4 |
| UI components | Material UI 5, MUI X Data Grid |
| Routing | React Router 6 |
| HTTP requests | Axios |
| Forms | React Hook Form |
| Charts and maps | Nivo (Bar, Line, Pie, Geo) |
| Calendar | FullCalendar |
| Backend | PHP 8.3+, Laravel 13 |
| Authentication | Laravel Sanctum |
| Database layer | Laravel Eloquent ORM |
| Hosting configuration | Firebase Hosting |

## Project Structure

```text
React-Admin-Dashboard-master/
├── backend/                  # Laravel API
│   ├── app/
│   ├── bootstrap/
│   ├── config/
│   ├── database/
│   ├── routes/
│   ├── tests/
│   └── composer.json
├── public/                   # Static frontend assets
├── src/
│   ├── components/           # Header, sidebar, top bar
│   ├── context/              # Authentication context
│   ├── page/
│   │   ├── auth/             # Login and registration
│   │   ├── dashboard/
│   │   ├── team/
│   │   ├── contacts/
│   │   ├── invoices/
│   │   ├── form/
│   │   ├── calendar/
│   │   ├── faq/
│   │   ├── barChart/
│   │   ├── pieChart/
│   │   ├── lineChart/
│   │   └── geography/
│   ├── services/             # API services
│   ├── App.jsx
│   ├── main.jsx
│   └── theme.jsx
├── .env                      # Local frontend environment configuration
├── firebase.json             # Firebase Hosting configuration
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- PHP 8.3 or newer
- Composer
- A database supported by the Laravel backend
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Abdallahfathii/React-Admin-Dashboard-master.git
cd React-Admin-Dashboard-master
```

### 2. Configure and run the backend

Open a terminal in the backend directory:

```bash
cd backend
composer install
```

Create the backend environment file:

**Windows PowerShell**
```powershell
Copy-Item .env.example .env
```

**macOS / Linux**
```bash
cp .env.example .env
```

Generate the Laravel application key and run the database migrations:

```bash
php artisan key:generate
php artisan migrate
```

Start the API:

```bash
php artisan serve
```

The default local API server is usually available at `http://127.0.0.1:8000`.

### 3. Configure and run the frontend

Open another terminal in the repository root:

```bash
npm install
npm run dev
```

Vite normally serves the frontend at [http://localhost:5173](http://localhost:5173).

The API client currently uses `http://127.0.0.1:8000/api` as its base URL in `src/services/authService.js`. Update that setting to match your backend URL when required.

## API Overview

The Laravel API routes are defined in `backend/routes/api.php`.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a user |
| POST | `/api/auth/login` | Public | Authenticate and issue a token |
| POST | `/api/auth/logout` | Authenticated | Revoke the current token |
| GET | `/api/auth/me` | Authenticated | Get the current user |
| GET | `/api/users` | Authenticated | List users |
| POST | `/api/users` | Authenticated | Create a user |
| GET | `/api/users/{id}` | Authenticated | Get a user |
| PUT/PATCH | `/api/users/{id}` | Authenticated | Update a user |
| DELETE | `/api/users/{id}` | Authenticated | Delete a user |
| GET | `/api/dashboard/stats` | Authenticated | Get dashboard statistics |

Protected API routes use Laravel Sanctum authentication. The frontend authentication service stores the returned bearer token in browser local storage and attaches it to API requests.

## Build for Production

Build the frontend:

```bash
npm run build
```

Vite generates the production files in `dist/`.

The repository includes `firebase.json` configured to serve the `dist` directory and rewrite application routes to `index.html`. To deploy using Firebase Hosting, install and configure the Firebase CLI, then run:

```bash
firebase deploy
```

Deploy the Laravel backend separately to a PHP-compatible hosting environment and configure the frontend API URL to point to the deployed API.

## Configuration and Security

- Keep production credentials, API keys, database passwords, and application secrets out of Git.
- Use environment-specific configuration for API URLs.
- Serve the frontend and API over HTTPS in production.
- Configure Laravel CORS and allowed origins for the deployed frontend domain.
- Protect user-management endpoints with appropriate authorization policies and roles before exposing them publicly.
- Use secure token storage and review the risks of storing bearer tokens in browser local storage.
- Do not use local development URLs as production API endpoints.

## العربية

### نبذة عن المشروع

**React Admin Dashboard** هو نظام لوحة تحكم إدارية Full-Stack، يتكون من واجهة أمامية باستخدام React وVite وMaterial UI، وBackend باستخدام Laravel REST API.

يوفر المشروع واجهة لإدارة المستخدمين وعرض الإحصائيات والرسوم البيانية والجداول والتقويم والنماذج، مع تسجيل الدخول وحماية الصفحات التي تتطلب مصادقة.

### المميزات

- لوحة تحكم تعرض ملخصات وإحصائيات.
- رسوم بيانية Bar وLine وPie.
- عرض بيانات جغرافية.
- تسجيل مستخدم جديد وتسجيل الدخول والخروج.
- حماية الصفحات باستخدام Authentication Context.
- إدارة المستخدمين من خلال Laravel API.
- صفحات الفريق وجهات الاتصال والفواتير.
- نماذج إدخال بيانات وتقويم وأسئلة شائعة.
- قائمة جانبية وشريط علوي للتنقل.
- دعم الوضع الفاتح والداكن.

### التقنيات المستخدمة

- React 18 وJavaScript
- Vite 4
- Material UI 5 وMUI Data Grid
- React Router 6
- Axios
- React Hook Form
- Nivo Charts
- FullCalendar
- PHP 8.3 وLaravel 13
- Laravel Sanctum
- Firebase Hosting لإعداد استضافة الواجهة الأمامية

### تشغيل المشروع

1. ثبّت Node.js وnpm وPHP 8.3 وComposer.
2. شغّل Backend من مجلد `backend` باستخدام `composer install`.
3. أنشئ ملف `.env` من `.env.example`، ثم نفّذ `php artisan key:generate`.
4. نفّذ `php artisan migrate` لإنشاء جداول قاعدة البيانات.
5. شغّل Laravel باستخدام `php artisan serve`.
6. ارجع إلى المجلد الرئيسي ونفّذ `npm install`.
7. شغّل الواجهة باستخدام `npm run dev`.
8. افتح [http://localhost:5173](http://localhost:5173).

### إعداد API

عنوان الـ API الافتراضي موجود في `src/services/authService.js`:

`http://127.0.0.1:8000/api`

غيّره إذا كان الـ Backend يعمل على عنوان مختلف.

---

## License

No repository-level license file was identified when this README was prepared. Unless a license is added, all rights remain with the copyright holder. Do not assume the project is open-source or available for reuse.
