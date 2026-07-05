import { SignJWT, jwtVerify } from 'jose';

const getSecretKey = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET environment variable is not set.');
  }
  return new TextEncoder().encode(secret);
};

export const signJwt = async (payload) => {
  try {
    const secret = getSecretKey();
    const alg = 'HS256';
    return new SignJWT(payload)
      .setProtectedHeader({ alg })
      .setIssuedAt()
      .setExpirationTime('1d') // Token expires in 1 day
      .sign(secret);
  } catch (error) {
    console.error('Error signing JWT:', error);
    throw new Error('Could not sign token');
  }
};

export const verifyJwt = async (token) => {
  try {
    const secret = getSecretKey();
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (error) {
    console.error('Error verifying JWT:', error);
    return null; // Return null instead of throwing to easily check if token is valid
  }
};
