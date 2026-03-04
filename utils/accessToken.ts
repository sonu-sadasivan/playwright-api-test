import fs from 'fs';
import path from 'path';

export function getToken() {
    const tokenPath = path.resolve(process.cwd(), '.auth', 'token.json');
    const token = fs.existsSync(tokenPath)
        ? JSON.parse(fs.readFileSync(tokenPath, 'utf-8')).access_token
        : undefined;
    return token;
}
