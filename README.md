# Food For Body

Comprehensive full-stack health and wellness platform with Node.js/Express + PostgreSQL backend and Next.js frontend.

## Project Structure

```text
food-for-body/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.ts
│   │   └── index.ts
│   ├── tests/
│   ├── .env.example
│   └── docker-compose.yml
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── styles/
│   │   ├── lib/
│   │   ├── hooks/
│   │   └── types/
└── docs/
```

## Backend Features

- JWT auth with refresh tokens, email/password + social OAuth endpoint stubs
- Role-based access control (`client`, `coach`, `admin`)
- CMS for articles/recipes/workout plans/health tips with categories/tags
- Appointment booking with calendar integration stubs and email/SMS reminder service
- Real-time chat (Socket.IO), searchable message history
- Razorpay payment order creation + invoice and payment history
- Progress metrics, goals, and summary endpoints for visualization
- Recommendation endpoint with personalized suggestions
- Admin endpoints for users/content/payments/analytics
- Security middleware: Helmet, CORS, rate limiting, bcrypt hashing, Zod validation, sanitization

## API Endpoints

- `/api/auth/*`
- `/api/users/*`
- `/api/coaches/*`
- `/api/content/*`
- `/api/appointments/*`
- `/api/chat/*`
- `/api/payments/*`
- `/api/progress/*`
- `/api/recommendations/*`
- `/api/admin/*`

## Frontend Features

- White/Aqua/Black design system
- Responsive pages for Home, About, Services, Blog, Dashboard, Booking, Contact, Auth, Profile
- Framer Motion powered 3D micro-animations and depth effects
- Recharts data visualization for progress chart
- Accessibility-friendly semantic layout and form labels
- Indian wellness content touch (Ayurveda, Yoga, Pranayama, mindful living)

## Setup

### Backend

```bash
cd backend
cp .env.example .env
npm install
npm run test
npm run build
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run build
npm run dev
```
