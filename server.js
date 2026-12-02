import http from 'http';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const DIST = path.join(__dirname, 'dist');
const ROOT = fs.existsSync(DIST) ? DIST : __dirname;

const MIME_TYPES = {
    '.html': 'text/html; charset=UTF-8',
    '.css': 'text/css; charset=UTF-8',
    '.js': 'application/javascript; charset=UTF-8',
    '.mjs': 'application/javascript; charset=UTF-8',
    '.json': 'application/json; charset=UTF-8',
    '.xml': 'application/xml; charset=UTF-8',
    '.webmanifest': 'application/manifest+json; charset=UTF-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.pdf': 'application/pdf',
    '.txt': 'text/plain; charset=UTF-8',
};

const COMPRESSIBLE_EXTS = new Set([
    '.html',
    '.css',
    '.js',
    '.mjs',
    '.json',
    '.xml',
    '.svg',
    '.txt',
    '.webmanifest',
]);

function getCacheControl(reqUrl, ext) {
    if (reqUrl.startsWith('/assets/') || reqUrl.startsWith('/fonts/')) {
        return 'public, max-age=31536000, immutable';
    }
    if (ext === '.webp' || ext === '.png' || ext === '.jpg' || ext === '.jpeg' || ext === '.ico' || ext === '.svg') {
        return 'public, max-age=604800';
    }
    if (ext === '.pdf' || ext === '.css') {
        return 'public, max-age=86400';
    }
    // no-cache allows bfcache restoration while always revalidating fresh HTML
    return 'no-cache';
}

const server = http.createServer((req, res) => {
    let reqUrl = '/';
    try {
        reqUrl = decodeURIComponent((req.url || '/').split('?')[0].split('#')[0]);
    } catch {
        reqUrl = '/';
    }

    if (reqUrl === '/favicon') {
        reqUrl = '/favicon.ico';
    }

    // Prevent path traversal outside ROOT
    const safePath = path.normalize(reqUrl).replace(/^(\.\.[/\\])+/, '');
    let filePath = path.join(ROOT, safePath);
    const hasExtension = path.extname(reqUrl) !== '';
    const isWellKnown = reqUrl.startsWith('/.well-known/');

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
    } else if (!fs.existsSync(filePath)) {
        if (!hasExtension && !isWellKnown) {
            if (fs.existsSync(filePath + '.html')) {
                filePath = filePath + '.html';
            } else if (fs.existsSync(path.join(filePath, 'index.html'))) {
                filePath = path.join(filePath, 'index.html');
            } else if (fs.existsSync(path.join(ROOT, 'index.html'))) {
                // SPA fallback only for extensionless client routes
                filePath = path.join(ROOT, 'index.html');
            }
        }
    }

    const securityHeaders = {
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'SAMEORIGIN',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Cross-Origin-Opener-Policy': 'same-origin',
    };

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404, {
            ...securityHeaders,
            'Content-Type': 'text/plain; charset=UTF-8',
            'Cache-Control': 'no-cache',
        });
        res.end('404 Not Found');
        return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const cacheControl = getCacheControl(reqUrl, ext);

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, {
                ...securityHeaders,
                'Content-Type': 'text/plain; charset=UTF-8',
                'Cache-Control': 'no-cache',
            });
            res.end('500 Internal Server Error');
            return;
        }

        const acceptEncoding = String(req.headers['accept-encoding'] || '');
        const shouldCompress = COMPRESSIBLE_EXTS.has(ext) && data.length > 512;

        const baseHeaders = {
            ...securityHeaders,
            'Content-Type': contentType,
            'Cache-Control': cacheControl,
            'Vary': 'Accept-Encoding',
        };

        if (shouldCompress && acceptEncoding.includes('br')) {
            zlib.brotliCompress(data, (zErr, compressed) => {
                if (zErr) {
                    res.writeHead(200, baseHeaders);
                    res.end(data);
                    return;
                }
                res.writeHead(200, { ...baseHeaders, 'Content-Encoding': 'br' });
                res.end(compressed);
            });
            return;
        }

        if (shouldCompress && acceptEncoding.includes('gzip')) {
            zlib.gzip(data, (zErr, compressed) => {
                if (zErr) {
                    res.writeHead(200, baseHeaders);
                    res.end(data);
                    return;
                }
                res.writeHead(200, { ...baseHeaders, 'Content-Encoding': 'gzip' });
                res.end(compressed);
            });
            return;
        }

        res.writeHead(200, baseHeaders);
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`\n======================================================`);
    console.log(`🚀 Sertaç Kahraman - React Portfolyo Çalışıyor!`);
    console.log(`👉 Tarayıcınızda açın: http://localhost:${PORT}`);
    console.log(`📁 Dağıtım Kaynağı: ${ROOT}`);
    console.log(`======================================================\n`);
});
