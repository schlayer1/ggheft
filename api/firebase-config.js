/**
 * Returns the public Firebase Web SDK configuration from Vercel environment variables
 * so no Firebase keys need to be committed to GitHub.
 */
export function GET() {
  const config = {
    apiKey: process.env.FIREBASE_API_KEY || '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
    appId: process.env.FIREBASE_APP_ID || ''
  };

  if (!config.apiKey || !config.projectId || !config.appId) {
    console.error('Missing Firebase environment variables on server');
    return Response.json(
      { error: 'Firebase configuration is missing on the server.' },
      { status: 500 }
    );
  }

  return Response.json(config, {
    headers: {
      'Cache-Control': 'public, max-age=300, s-maxage=3600'
    }
  });
}
