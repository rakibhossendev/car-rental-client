import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient, emailOTPClient } from "better-auth/client/plugins"
import { auth } from "./auth";

// The auth server is hosted by this app (route: /api/auth/[...all]), so the
// browser client always calls same-origin — no `baseURL` here on purpose.
// Passing `env.BETTER_AUTH_URL` previously created conflicting configuration:
// a stale localhost value (or a wrong value in Vercel) would point the
// browser at the wrong auth host in production.
export const authClient = createAuthClient({
    plugins: [
        jwtClient(),
        emailOTPClient(),
        inferAdditionalFields<typeof auth>()
    ]
})

export const { signIn, signOut, signUp, useSession, emailOtp, changePassword } = authClient
