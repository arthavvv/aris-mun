# ARIS MUN — Production Platform

Single Next.js application containing the cinematic public site, delegate registration, Razorpay payment flow, PostgreSQL persistence, digital QR passes, PDF passes, admin dashboard and venue scanner.

## Required Vercel environment variables
- DATABASE_URL
- RAZORPAY_KEY_ID
- RAZORPAY_KEY_SECRET
- RAZORPAY_WEBHOOK_SECRET
- NEXT_PUBLIC_APP_URL
- MUN_NAME=ARIS MUN
- MUN_YEAR=2026
- REGISTRATION_FEE_PAISE=49900
- ADMIN_EMAIL
- ADMIN_PASSWORD
- AUTH_SECRET (32+ random characters)

Razorpay secrets must stay server-side. Configure the webhook at `/api/payment/webhook` and verify it in Test Mode before going live.
