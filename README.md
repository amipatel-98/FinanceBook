# Blurbee Book

A cross-platform cash book application built with **Angular 16** and **Ionic 7**. Track cash in/out per book, manage members with role-based access, and export reports — all with **dummy data** stored in the browser (no backend required).

Works on **Web**, **iOS**, and **Android** via Capacitor.

## Features

- **Global roles**: Admin (full access) and Accountant (manage books)
- **Books**: Create multiple cash books with balance summary
- **Entries**: Cash in / cash out with amount, contact, remark, category, attachments (image/PDF), custom fields
- **Reports**: Day-wise, contact-wise, category-wise, all entries — download as **Excel** or **PDF**
- **Members**: Invite users per book with roles — Book Admin, Data Operator, Viewer
- **Responsive UI**: Mobile-first Ionic design, optimized for tablet/desktop

## Demo Users

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@cashbook.com | admin123 |
| Accountant | accountant@cashbook.com | acc123 |
| Data Operator | operator@cashbook.com | op123 |
| Viewer | viewer@cashbook.com | view123 |

Tap any demo account on the login screen to auto-fill credentials.

## Project Structure

```
src/app/
├── core/
│   ├── data/          # Dummy seed data
│   ├── guards/        # Auth, book access, admin guards
│   ├── models/        # TypeScript interfaces & enums
│   ├── services/      # Business logic (localStorage)
│   └── utils/
├── shared/            # Pipes, reusable components
└── features/
    ├── auth/          # Login
    ├── tabs/          # Main tab navigation
    ├── dashboard/
    ├── books/
    ├── book-detail/   # Entries list & form
    ├── reports/
    ├── members/
    ├── profile/
    └── admin/         # User management (admin only)
```

## Getting Started

### Web (development)

```bash
npm install
npm start
```

Open http://localhost:4200

### Production build

```bash
npm run build:prod
```

### iOS / Android (Capacitor)

Requires Xcode (iOS) or Android Studio (Android).

```bash
npm run build
npx cap sync
npx cap open ios      # or: npm run cap:ios
npx cap open android  # or: npm run cap:android
```

## Data Storage

All data is persisted in `localStorage` under the key `cashbook_app_state`. Use **Profile → Reset Demo Data** to restore the original sample dataset.

## Tech Stack

- Angular 16
- Ionic 7
- Capacitor 5
- jsPDF + jspdf-autotable (PDF export)
- SheetJS / xlsx (Excel export)

## License

Private — demo project.
