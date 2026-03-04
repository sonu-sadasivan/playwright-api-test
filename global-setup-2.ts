
import { request, FullConfig } from '@playwright/test';
import fs from 'fs';
import path from 'path';

// export default async function globalSetup2() {
//   const uri = '/b2cqathefa.onmicrosoft.com/b2c_1a_signinroles_automation/oauth2/v2.0/token';
//     const fullUrl = buildUrl(process.env.API_DOMAIN!, `${process.env.FAN_URI!}${uri}`, {
//       'subscription-key': `${process.env.FAN_SUBSCRIPTION_KEY!}`,
//     });
//     collectUrl(fullUrl);
//     const res = await request.get(fullUrl);


// }

export default async function globalSetup() {
  // Create your own request context
  const api = await request.newContext({
    // optionally set baseURL, extraHTTPHeaders, etc.
    baseURL: 'https://b2cqathefa.b2clogin.com',
  });

  try {
    const resp = await api.post('/b2cqathefa.onmicrosoft.com/b2c_1a_signinroles_automation/oauth2/v2.0/token',{ 
      form: {
        grant_type:'password',
        username:'xyzag@mailto.plus',
        password:'Welcome@2020',
        client_id:'2f31ef77-3d01-46d0-a2af-4c823e43e8db',
        scope:'openid offline_access 2f31ef77-3d01-46d0-a2af-4c823e43e8db'
      } 
    }
    ); // or full URL if no baseURL
    
    if (!resp.ok()) {
      console.error('Global teardown GET failed:', resp.status(), await safeText(resp));
      process.exitCode = 1; // mark run as failed if you want
    }
    const json = await resp.json();
    
  const tokenPath = path.resolve(__dirname, '.auth', 'token.json');
  fs.mkdirSync(path.dirname(tokenPath), { recursive: true });
  fs.writeFileSync(tokenPath, JSON.stringify({ ...json, fetchedAt: Date.now() }, null, 2), 'utf-8');
  console.log("asds")
} catch (err) {
    console.error('Global teardown error:', err);
    process.exitCode = 1;
  } finally {
    await api.dispose();
  }
}

async function safeText(r: any) {
  try { return await r.text(); } catch { return '<no body>'; }
}

