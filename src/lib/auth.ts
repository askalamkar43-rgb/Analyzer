import 'server-only';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';

const secretKey = process.env.COOKIE_SECRET;
if (!secretKey) {
  throw new Error('COOKIE_SECRET environment variable is not set');
}
const key = new TextEncoder().encode(secretKey);
const cookieName = 'upstox_session';

export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d') // Token expires in 1 day
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ['HS256'],
    });
    return payload;
  } catch (error) {
    return null;
  }
}

export async function setSession(accessToken: string) {
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  const session = await encrypt({ accessToken, expires });

  cookies().set(cookieName, session, {
    expires,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
}

export async function clearSession() {
  cookies().set(cookieName, '', { expires: new Date(0), path: '/' });
}

export async function getAccessToken(): Promise<string | null> {
  const cookieValue = cookies().get(cookieName)?.value;
  if (!cookieValue) return null;

  const session = await decrypt(cookieValue);
  if (!session?.accessToken) return null;

  return session.accessToken;
}
