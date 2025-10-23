This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

---

# DriveWipe Admin & License Management

## Features

- Admin login, forgot/reset password (JWT, bcrypt, nodemailer placeholder)
- Admin user management (CRUD, license count, protected endpoints)
- License consumption/restore endpoints (API key or JWT)
- Admin Panel UI (Next.js App Router, TypeScript, MUI, Tailwind)
- MongoDB Atlas (Mongoose models for Admin/User)
- All new code is TypeScript (`.ts`/`.tsx`)

---

## Folder Structure

```
/models
  Admin.ts
  User.ts
/lib
  dbConnect.ts
  jwt.ts
  password.ts
  email.ts
  authMiddleware.ts
  apiClient.ts
  rateLimiter.ts
/app/api/admin/login/route.ts
/app/api/admin/forgot-password/route.ts
/app/api/admin/reset-password/route.ts
/app/api/admin/users/route.ts
/app/api/admin/users/[id]/route.ts
/app/api/licenses/consume/route.ts
/app/api/licenses/restore/route.ts
/app/(admin)/login/page.tsx
/app/(admin)/forgot-password/page.tsx
/app/(admin)/reset-password/page.tsx
/app/(admin)/dashboard/page.tsx
/app/(admin)/users/page.tsx
/app/(admin)/layout.tsx
```

---

## Environment Variables

Create `.env.local` in your project root:

```
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<strong-jwt-secret>
JWT_EXPIRES_IN=1h
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-pass
EMAIL_FROM="DriveWipe no-reply@example.com"
API_KEY_FOR_LICENSES=<random-shared-api-key-for-drives>
```

---

## Install & Run

```bash
git checkout -b feature/admin-license-ts
npm install
# If you don't have TypeScript yet:
# npm install --save-dev typescript @types/node @types/jsonwebtoken @types/bcryptjs @types/uuid
# Next.js will auto-create tsconfig.json if missing
npm run dev
```

---

## Tailwind/MUI Setup

- Tailwind: If not present, add `tailwind.config.js` and include Tailwind in `globals.css`.
- MUI: Already wrapped in ThemeProvider in `/app/(admin)/layout.tsx`.

---

## Example cURL Commands

**Admin Login**
```bash
curl -X POST http://localhost:3000/api/admin/login \
-H "Content-Type: application/json" \
-d '{"usernameOrEmail":"admin","password":"secret"}'
```

**Forgot Password**
```bash
curl -X POST http://localhost:3000/api/admin/forgot-password \
-H "Content-Type: application/json" \
-d '{"email":"admin@example.com"}'
```

**Reset Password**
```bash
curl -X POST http://localhost:3000/api/admin/reset-password \
-H "Content-Type: application/json" \
-d '{"token":"<token-from-email>","newPassword":"newpass"}'
```

**Get Users (Admin)**
```bash
curl -X GET http://localhost:3000/api/admin/users?page=1&limit=20 \
-H "Authorization: Bearer <JWT>"
```

**Create User (Admin)**
```bash
curl -X POST http://localhost:3000/api/admin/users \
-H "Authorization: Bearer <JWT>" \
-H "Content-Type: application/json" \
-d '{"username":"u1","email":"u1@example.com","password":"pass","noOfLicense":10}'
```

**Update User (Admin)**
```bash
curl -X PUT http://localhost:3000/api/admin/users/<userId> \
-H "Authorization: Bearer <JWT>" \
-H "Content-Type: application/json" \
-d '{"username":"newname","noOfLicense":12}'
```

**Delete User (Admin)**
```bash
curl -X DELETE http://localhost:3000/api/admin/users/<userId> \
-H "Authorization: Bearer <JWT>"
```

**Consume License (Device)**
```bash
curl -X POST http://localhost:3000/api/licenses/consume \
-H "Content-Type: application/json" \
-H "x-api-key: <API_KEY_FOR_LICENSES>" \
-d '{"licenseKey":"<LICENSE_KEY>","consumeCount":1}'
```

**Restore License (Device)**
```bash
curl -X POST http://localhost:3000/api/licenses/restore \
-H "Content-Type: application/json" \
-H "x-api-key: <API_KEY_FOR_LICENSES>" \
-d '{"licenseKey":"<LICENSE_KEY>","restoreCount":1}'
```

---

## TypeScript Migration (if project is JS)

- Add `tsconfig.json` (Next.js will auto-create if missing).
- Install TypeScript and types:  
  `npm install --save-dev typescript @types/node @types/jsonwebtoken @types/bcryptjs @types/uuid`
- Keep existing JS files; all new features are in `.ts`/`.tsx`.
- You can incrementally migrate JS files to TS as needed.

---

## Manual Test Steps

1. Register an admin in MongoDB manually (set `passwordHash` using bcrypt).
2. Login via `/admin/login` page.
3. Use Admin Panel to add/edit/delete users.
4. Use cURL to test license consume/restore endpoints.
5. Test forgot/reset password flow (check email logs or SMTP).

---

## Security Notes

- Change all secrets in `.env.local` before deploying.
- SMTP and JWT secrets must be strong and private.
- API key for device endpoints must not be public.

---

## Merge Guidance

- All new files are TypeScript and do not overwrite unrelated files.
- If you have existing `/models` or `/lib`, merge new code in.
- Use `git status` to review changes before merging to main.

---

# End of README Section
