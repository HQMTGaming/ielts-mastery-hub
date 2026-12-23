<?php
// Local PHP built-in server router: php -S 127.0.0.1:8080 router.php
$uriPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/';

if (str_starts_with($uriPath, '/api/') || $uriPath === '/php-api/api.php') {
    require __DIR__ . '/php-api/api.php';
    return true;
}

if (
    str_contains($uriPath, '..') ||
    str_starts_with($uriPath, '/src') ||
    str_starts_with($uriPath, '/data') ||
    str_starts_with($uriPath, '/php-api') ||
    str_starts_with($uriPath, '/storage-data') ||
    str_ends_with($uriPath, '.env') ||
    str_ends_with($uriPath, 'package.json') ||
    str_ends_with($uriPath, 'server.js')
) {
    http_response_code(403);
    echo 'Forbidden';
    return true;
}

$publicDir = __DIR__ . DIRECTORY_SEPARATOR . 'public';
$target = $uriPath === '/' ? '/index.html' : $uriPath;
$filePath = $publicDir . str_replace('/', DIRECTORY_SEPARATOR, $target);

if (!file_exists($filePath) || is_dir($filePath)) {
    $filePath = $publicDir . DIRECTORY_SEPARATOR . 'index.html';
}

$ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
$mimes = [
    'html' => 'text/html; charset=utf-8',
    'js' => 'application/javascript; charset=utf-8',
    'css' => 'text/css; charset=utf-8',
    'json' => 'application/json; charset=utf-8',
    'webmanifest' => 'application/manifest+json; charset=utf-8',
    'svg' => 'image/svg+xml',
    'png' => 'image/png',
    'jpg' => 'image/jpeg'
];
header('Content-Type: ' . ($mimes[$ext] ?? 'application/octet-stream'));
header('X-Content-Type-Options: nosniff');
header('Content-Disposition: inline');
if ($target === '/sw.js') {
    header('Service-Worker-Allowed: /');
    header('Cache-Control: no-cache');
}
readfile($filePath);
return true;
