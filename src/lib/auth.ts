import { env } from "@/config/env-config";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { betterAuth } from "better-auth";
import { jwt, emailOTP } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { sendVerificationOtpEmail } from "./email/send-verification-email";

const client = new MongoClient(env.MONGODB_DATABASE_URL as string);
const db = client.db(process.env.MONGODB_DB_NAME || "car-rental-platform-db");

// ---------------------------------------------------------------------------
// Origin / baseURL configuration
//
// Architecture: Better Auth is hosted BY this Next.js app — the catch-all
// route `src/app/api/auth/[...all]/route.ts` serves every auth endpoint
// (`/api/auth/*`, `/api/auth/jwks`, …). The auth server origin is therefore
// the FRONTEND origin, never the Express API origin.
//
// - On Vercel (`process.env.VERCEL` is set by the platform) `baseURL` is
//   pinned to the canonical production frontend origin. This keeps auth
//   working even if a stale dev value such as `BETTER_AUTH_URL=http://localhost:3000`
//   is present in the Vercel project — that stale value was the root cause of
//   the production `403 {"message":"Invalid origin"}` on sign-in/sign-up.
// - Locally `BETTER_AUTH_URL` (http://localhost:3000) is used as-is.
//
// `trustedOrigins` is what Better Auth's CSRF/origin check validates against:
// production trusts exactly the production frontend origin; localhost origins
// are added only when the app is NOT deployed. No wildcards, no arbitrary
// origins. (Better Auth additionally trusts the origin of `baseURL` itself.)
// ---------------------------------------------------------------------------
const FRONTEND_ORIGIN = process.env.BETTER_AUTH_URL || "https://car-rental-platform.vercel.app";
const isDeployed = Boolean(process.env.VERCEL);
const localhostOrigins = [ "http://localhost:3000", "http://127.0.0.1:3000" ];

export const auth = betterAuth({
    baseURL: isDeployed ? FRONTEND_ORIGIN : env.BETTER_AUTH_URL,
    trustedOrigins: isDeployed ? [ FRONTEND_ORIGIN ] : localhostOrigins,
    database: mongodbAdapter(db, { client }),
    emailVerification: {
        autoSignInAfterVerification: true,
    },
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
    },
    user: {
        additionalFields: {
            role: {
                type: [ "admin", "customer", "owner" ],
                input: false,
                defaultValue: "customer"
            }
        }
    },
    plugins: [
        jwt(),
        emailOTP({
            async sendVerificationOTP({ email, otp }) {
                await sendVerificationOtpEmail({ email, otp });
            },
            expiresIn: 300, // 5 minutes expiration
            otpLength: 6,
            storeOTP: "hashed", // Hashed in database (never plaintext)
            sendVerificationOnSignUp: false,
        })
    ],
    session: {
        cookieCache: {
            enabled: true,
            strategy: "jwt",
            maxAge: 7 * 24 * 60 * 60, // 7 days
        }
    },
    socialProviders: {
        google: {
            clientId: env.BETTER_AUTH_GOOGLE_CLIENT_ID as string,
            clientSecret: env.BETTER_AUTH_GOOGLE_CLIENT_SECRET as string,
        }
    }
})
