<?php
declare(strict_types=1);

require_once __DIR__ . '/storage.php';

ensure_dirs();
ensure_default_admin();

function b64url_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function b64url_decode(string $data): string {
    return base64_decode(strtr($data, '-_', '+/'));
}

function sign_token(array $payload): string {
    $data = b64url_encode(json_encode($payload));
    $sig = b64url_encode(hash_hmac('sha256', $data, get_app_secret(), true));
    return $data . '.' . $sig;
}

function verify_token(?string $token): ?array {
    if (!$token) return null;
    $parts = explode('.', $token);
    if (count($parts) !== 2) return null;
    [$data, $sig] = $parts;
    $expected = b64url_encode(hash_hmac('sha256', $data, get_app_secret(), true));
    if (!hash_equals($expected, $sig)) return null;
    $payload = json_decode(b64url_decode($data), true);
    if (!is_array($payload)) return null;
    if (isset($payload['exp']) && (time() * 1000) > $payload['exp']) return null;
    return $payload;
}

function get_auth_user(string $bodyToken = ''): ?array {
    $token = '';
    if (isset($_SERVER['HTTP_AUTHORIZATION']) && str_starts_with($_SERVER['HTTP_AUTHORIZATION'], 'Bearer ')) {
        $token = trim(substr($_SERVER['HTTP_AUTHORIZATION'], 7));
    }
    if (!$token) {
        $token = $_COOKIE['hqmt_session'] ?? $_COOKIE['ielts_session'] ?? '';
    }
    if (!$token && $bodyToken) {
        $token = $bodyToken;
    }
    $payload = verify_token($token);
    if (!$payload || empty($payload['uid'])) return null;
    return get_user_by_id($payload['uid']);
}

function send_json(int $status, $data): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    header('Content-Disposition: inline');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function read_json_body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}

function sanitize_user(array $u): array {
    return [
        'id' => $u['id'],
        'email' => $u['email'],
        'name' => $u['name'],
        'role' => $u['role'],
        'targetBand' => $u['targetBand'],
        'twoFactorEnabled' => !empty($u['twoFactorEnabled']),
        'xp' => compute_xp($u['progress']),
        'createdAt' => $u['createdAt'],
        'updatedAt' => $u['updatedAt']
    ];
}

function b32_generate(int $len = 20): string {
    $alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $bytes = random_bytes($len);
    $bits = 0; $val = 0; $out = '';
    for ($i = 0; $i < strlen($bytes); $i++) {
        $val = ($val << 8) | ord($bytes[$i]);
        $bits += 8;
        while ($bits >= 5) {
            $out .= $alpha[($val >> ($bits - 5)) & 31];
            $bits -= 5;
        }
    }
    if ($bits > 0) $out .= $alpha[($val << (5 - $bits)) & 31];
    return $out;
}

function b32_decode(string $str): string {
    $alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    $clean = preg_replace('/[^A-Z2-7]/', '', strtoupper($str));
    $bits = 0; $val = 0; $out = '';
    for ($i = 0; $i < strlen($clean); $i++) {
        $idx = strpos($alpha, $clean[$i]);
        if ($idx === false) continue;
        $val = ($val << 5) | $idx;
        $bits += 5;
        if ($bits >= 8) {
            $out .= chr(($val >> ($bits - 8)) & 0xff);
            $bits -= 8;
        }
    }
    return $out;
}

function verify_totp(?string $secret, ?string $code): bool {
    $clean = preg_replace('/\s+/', '', (string)$code);
    if (!preg_match('/^\d{6}$/', $clean) || !$secret) return false;
    $key = b32_decode($secret);
    $step = (int)floor(time() / 30);
    foreach ([-1, 0, 1] as $d) {
        $cnt = $step + $d;
        $msg = pack('N*', 0, $cnt);
        $hash = hash_hmac('sha1', $msg, $key, true);
        $off = ord($hash[19]) & 0x0f;
        $bin = ((ord($hash[$off]) & 0x7f) << 24) | ((ord($hash[$off + 1]) & 0xff) << 16) | ((ord($hash[$off + 2]) & 0xff) << 8) | (ord($hash[$off + 3]) & 0xff);
        if (str_pad((string)($bin % 1000000), 6, '0', STR_PAD_LEFT) === $clean) return true;
    }
    return false;
}

function parse_device_label(): string {
    $ua = (string)($_SERVER['HTTP_USER_AGENT'] ?? '');
    $b = str_contains($ua, 'Edg/') ? 'Edge' : (str_contains($ua, 'Chrome/') ? 'Chrome' : (str_contains($ua, 'Firefox/') ? 'Firefox' : (str_contains($ua, 'Safari/') ? 'Safari' : 'Browser')));
    $os = str_contains($ua, 'Windows') ? 'Windows' : (str_contains($ua, 'Android') ? 'Android' : ((str_contains($ua, 'iPhone') || str_contains($ua, 'iPad')) ? 'iOS' : (str_contains($ua, 'Mac OS') ? 'macOS' : 'Device')));
    return "$b • $os";
}

function record_security_event(array &$user, string $action, string $detail = '', bool $isAlert = false): void {
    $entry = [
        'id' => 'sec_' . time() . '_' . mt_rand(100, 999),
        'action' => $action,
        'detail' => $detail,
        'device' => parse_device_label(),
        'ip' => (string)($_SERVER['REMOTE_ADDR'] ?? ''),
        'time' => gmdate('c')
    ];
    $logs = is_array($user['securityLogs'] ?? null) ? $user['securityLogs'] : [];
    array_unshift($logs, $entry);
    $user['securityLogs'] = array_slice($logs, 0, 20);
    if ($isAlert) {
        $entry['read'] = false;
        $alerts = is_array($user['securityAlerts'] ?? null) ? $user['securityAlerts'] : [];
        array_unshift($alerts, $entry);
        $user['securityAlerts'] = array_slice($alerts, 0, 10);
    }
}

function set_session_cookie(array $user): string {
    $token = sign_token([
        'uid' => $user['id'],
        'role' => $user['role'],
        'exp' => (time() + 30 * 24 * 3600) * 1000
    ]);
    setcookie('hqmt_session', $token, [
        'expires' => time() + 30 * 24 * 3600,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    return $token;
}

function load_base_vocab(): array {
    $file = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'data' . DIRECTORY_SEPARATOR . 'base_vocab.json';
    return read_json_file($file, []);
}

$uriPath = '';
if (!empty($_GET['route'])) {
    $uriPath = (string)$_GET['route'];
} else {
    $uriPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
    if (preg_match('#(/api/.*)$#', $uriPath, $m)) {
        $uriPath = $m[1];
    }
}
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($uriPath === '/api/health' && $method === 'GET') {
    $base = load_base_vocab();
    $center = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'center_vocab.json', []);
    send_json(200, [
        'ok' => true,
        'brand' => 'HQMT • English Hub',
        'engine' => 'php',
        'schemaVersion' => CURRENT_SCHEMA_VERSION,
        'dataDirConfigured' => true,
        'vocabCount' => count($base) + count($center)
    ]);
}

if ($uriPath === '/api/auth/register' && $method === 'POST') {
    $body = read_json_body();
    $email = strtolower(trim($body['email'] ?? ''));
    $password = (string)($body['password'] ?? '');
    $name = trim($body['name'] ?? 'Học viên');
    $targetBand = (string)($body['targetBand'] ?? '7.0');
    if (!$email || !str_contains($email, '@')) send_json(400, ['error' => 'Email không hợp lệ.']);
    if (strlen($password) < 6) send_json(400, ['error' => 'Mật khẩu tối thiểu 6 ký tự.']);
    try {
        $user = create_user($email, $password, $name, 'student', $targetBand);
        record_security_event($user, 'Tạo tài khoản', 'Đăng ký học viên mới', false);
        save_user($user);
        $token = set_session_cookie($user);
        send_json(201, ['user' => sanitize_user($user), 'progress' => $user['progress'], 'token' => $token]);
    } catch (RuntimeException $e) {
        if ($e->getMessage() === 'EMAIL_EXISTS') send_json(409, ['error' => 'Email này đã được đăng ký.']);
        send_json(400, ['error' => 'Dữ liệu không hợp lệ.']);
    }
}

if ($uriPath === '/api/auth/login' && $method === 'POST') {
    $body = read_json_body();
    $email = strtolower(trim($body['email'] ?? ''));
    $password = (string)($body['password'] ?? '');
    $user = get_user_by_email($email);
    if (!$user || !password_verify($password, $user['passwordHash'])) {
        if ($user) {
            record_security_event($user, 'Đăng nhập thất bại', 'Nhập sai mật khẩu', true);
            save_user($user);
        }
        send_json(401, ['error' => 'Email hoặc mật khẩu không đúng.']);
    }
    if (!empty($user['twoFactorEnabled'])) {
        $totpCode = trim((string)($body['totpCode'] ?? ''));
        if (!$totpCode) {
            send_json(200, ['requires2fa' => true, 'message' => 'Vui lòng nhập mã 6 số từ Google / Microsoft Authenticator.']);
        }
        if (!verify_totp($user['twoFactorSecret'] ?? '', $totpCode)) {
            record_security_event($user, 'Xác thực 2 lớp thất bại', 'Mã 6 số không đúng', true);
            save_user($user);
            send_json(401, ['error' => 'Mã xác thực 2 lớp (6 số) không đúng hoặc đã hết hạn.']);
        }
    }
    $curDev = parse_device_label();
    $prev = null;
    foreach (($user['securityLogs'] ?? []) as $lg) {
        if (($lg['action'] ?? '') === 'Đăng nhập thành công') { $prev = $lg; break; }
    }
    $isNewDev = $prev && !empty($prev['device']) && $prev['device'] !== $curDev;
    record_security_event($user, 'Đăng nhập thành công', $isNewDev ? "Thiết bị mới: $curDev" : 'Xác thực hợp lệ', $isNewDev);
    save_user($user);
    $token = set_session_cookie($user);
    $unread = array_values(array_filter($user['securityAlerts'] ?? [], fn($a) => empty($a['read'])));
    send_json(200, ['user' => sanitize_user($user), 'progress' => $user['progress'], 'token' => $token, 'securityAlerts' => $unread]);
}

if ($uriPath === '/api/auth/logout' && $method === 'POST') {
    setcookie('hqmt_session', '', ['expires' => time() - 3600, 'path' => '/', 'httponly' => true, 'samesite' => 'Lax']);
    send_json(200, ['ok' => true]);
}

if ($uriPath === '/api/auth/me' && $method === 'GET') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Chưa đăng nhập']);
    send_json(200, ['user' => sanitize_user($user), 'progress' => $user['progress']]);
}

if ($uriPath === '/api/auth/change-password' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $body = read_json_body();
    if (!password_verify((string)($body['oldPassword'] ?? ''), $user['passwordHash'])) {
        send_json(400, ['error' => 'Mật khẩu hiện tại không đúng.']);
    }
    $newPass = (string)($body['newPassword'] ?? '');
    if (strlen($newPass) < 6) send_json(400, ['error' => 'Mật khẩu mới tối thiểu 6 ký tự.']);
    $user['passwordHash'] = password_hash($newPass, PASSWORD_DEFAULT);
    record_security_event($user, 'Đổi mật khẩu', 'Cập nhật mật khẩu tài khoản', true);
    save_user($user);
    send_json(200, ['ok' => true]);
}

if ($uriPath === '/api/security/overview' && $method === 'GET') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $unread = array_values(array_filter($user['securityAlerts'] ?? [], fn($a) => empty($a['read'])));
    send_json(200, [
        'twoFactorEnabled' => !empty($user['twoFactorEnabled']),
        'currentDevice' => parse_device_label(),
        'logs' => $user['securityLogs'] ?? [],
        'alerts' => $unread
    ]);
}

if ($uriPath === '/api/security/clear-alerts' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $user['securityAlerts'] = array_map(function($a) { $a['read'] = true; return $a; }, $user['securityAlerts'] ?? []);
    save_user($user);
    send_json(200, ['ok' => true]);
}

if ($uriPath === '/api/auth/2fa/setup' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $body = read_json_body();
    if (!password_verify((string)($body['password'] ?? ''), $user['passwordHash'])) {
        send_json(400, ['error' => 'Mật khẩu hiện tại không đúng.']);
    }
    $secret = b32_generate(20);
    $user['pendingTwoFactorSecret'] = $secret;
    save_user($user);
    $label = rawurlencode('HQMT English Hub:' . $user['email']);
    $otpauthUrl = "otpauth://totp/{$label}?secret={$secret}&issuer=" . rawurlencode('HQMT English Hub');
    send_json(200, ['secret' => $secret, 'otpauthUrl' => $otpauthUrl]);
}

if ($uriPath === '/api/auth/2fa/verify' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $body = read_json_body();
    $secret = $user['pendingTwoFactorSecret'] ?? ($user['twoFactorSecret'] ?? '');
    if (!verify_totp($secret, (string)($body['code'] ?? ''))) {
        send_json(400, ['error' => 'Mã 6 số không đúng. Vui lòng kiểm tra lại ứng dụng Authenticator.']);
    }
    $user['twoFactorSecret'] = $secret;
    $user['pendingTwoFactorSecret'] = '';
    $user['twoFactorEnabled'] = true;
    record_security_event($user, 'Bật xác thực 2 lớp', 'Google / Microsoft Authenticator', false);
    save_user($user);
    send_json(200, ['ok' => true, 'twoFactorEnabled' => true]);
}

if ($uriPath === '/api/auth/2fa/disable' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $body = read_json_body();
    if (!password_verify((string)($body['password'] ?? ''), $user['passwordHash'])) {
        send_json(400, ['error' => 'Mật khẩu hiện tại không đúng.']);
    }
    $user['twoFactorEnabled'] = false;
    $user['twoFactorSecret'] = '';
    $user['pendingTwoFactorSecret'] = '';
    record_security_event($user, 'Tắt xác thực 2 lớp', 'Đã tắt 2FA', true);
    save_user($user);
    send_json(200, ['ok' => true, 'twoFactorEnabled' => false]);
}

if ($uriPath === '/api/profile' && $method === 'PUT') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $body = read_json_body();
    if (!empty($body['name'])) $user['name'] = mb_substr(trim($body['name']), 0, 60);
    if (!empty($body['targetBand'])) $user['targetBand'] = substr((string)$body['targetBand'], 0, 10);
    if (isset($body['examDate'])) $user['progress']['examDate'] = substr((string)$body['examDate'], 0, 20);
    if (isset($body['dailyGoal'])) $user['progress']['dailyGoal'] = max(1, min(50, (int)$body['dailyGoal']));
    $saved = save_user($user);
    send_json(200, ['user' => sanitize_user($saved), 'progress' => $saved['progress']]);
}

if ($uriPath === '/api/vocab' && $method === 'GET') {
    $user = get_auth_user();
    $base = load_base_vocab();
    $center = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'center_vocab.json', []);
    $custom = ($user && isset($user['progress']['customWords']) && is_array($user['progress']['customWords'])) ? $user['progress']['customWords'] : [];
    send_json(200, ['vocab' => array_merge($custom, $center, $base)]);
}

if ($uriPath === '/api/progress' && $method === 'GET') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    send_json(200, ['progress' => $user['progress'], 'xp' => compute_xp($user['progress'])]);
}

if ($uriPath === '/api/progress/sync' && $method === 'POST') {
    $body = read_json_body();
    $user = get_auth_user((string)($body['token'] ?? ''));
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập']);
    $c = $body['progress'] ?? $body;
    $s = $user['progress'];
    $merged = array_merge($s, is_array($c) ? $c : []);
    $merged['bestQuiz'] = max((int)($s['bestQuiz'] ?? 0), (int)($c['bestQuiz'] ?? 0));
    $merged['blitzBest'] = max((int)($s['blitzBest'] ?? 0), (int)($c['blitzBest'] ?? 0));
    $merged['essays'] = $s['essays'] ?? [];
    $user['progress'] = $merged;
    $saved = save_user($user);
    send_json(200, ['ok' => true, 'syncedAt' => $saved['updatedAt'], 'xp' => compute_xp($saved['progress']), 'progress' => $saved['progress']]);
}

if ($uriPath === '/api/writing/submit' && $method === 'POST') {
    $user = get_auth_user();
    if (!$user) send_json(401, ['error' => 'Vui lòng đăng nhập để lưu bài viết']);
    $body = read_json_body();
    $clean = trim((string)($body['text'] ?? ''));
    $words = $clean ? preg_split('/\s+/', $clean) : [];
    $wordCount = count($words);
    if ($wordCount < 10) send_json(400, ['error' => 'Bài viết quá ngắn (tối thiểu 10 từ).']);
    $base = load_base_vocab();
    $vocabSet = [];
    foreach ($base as $v) $vocabSet[strtolower($v['word'])] = true;
    $matched = [];
    foreach ($words as $w) {
        $low = preg_replace('/[^a-z]/', '', strtolower($w));
        if (strlen($low) >= 4 && isset($vocabSet[$low]) && !in_array($low, $matched, true)) {
            $matched[] = $low;
        }
    }
    $band = 5.0;
    if ($wordCount >= 150) $band += 0.5;
    if ($wordCount >= 250) $band += 0.5;
    if (count($matched) >= 3) $band += 0.5;
    if (count($matched) >= 6) $band += 0.5;
    if (preg_match('/[;]|\b(however|moreover|consequently|nevertheless|furthermore|although)\b/i', $clean)) $band += 0.5;
    $band = min(8.5, $band);

    $essay = [
        'id' => 'es_' . time(),
        'promptKey' => $body['promptKey'] ?? 'env',
        'text' => mb_substr($clean, 0, 6000),
        'wordCount' => $wordCount,
        'academicWords' => $matched,
        'academicRatio' => $wordCount ? (int)round((count($matched) / $wordCount) * 100) : 0,
        'estimatedBand' => number_format($band, 1),
        'createdAt' => gmdate('c')
    ];
    array_unshift($user['progress']['essays'], $essay);
    $user['progress']['essays'] = array_slice($user['progress']['essays'], 0, 30);
    $today = gmdate('Y-m-d');
    $user['progress']['activityLog'][$today] = ($user['progress']['activityLog'][$today] ?? 0) + 3;
    $saved = save_user($user);
    send_json(200, ['essay' => $essay, 'essays' => $saved['progress']['essays'], 'xp' => compute_xp($saved['progress'])]);
}

if ($uriPath === '/api/placement/submit' && $method === 'POST') {
    $user = get_auth_user();
    $body = read_json_body();
    $score = max(0, min(10, (int)($body['score'] ?? 0)));
    $level = 'B1 Foundation';
    $recommendedBand = '5.5';
    if ($score >= 8) { $level = 'C1-C2 Mastery'; $recommendedBand = '7.5+'; }
    elseif ($score >= 5) { $level = 'B2 Intensive'; $recommendedBand = '6.5'; }
    $placement = ['completed' => true, 'score' => $score, 'level' => $level, 'recommendedBand' => $recommendedBand, 'takenAt' => gmdate('c')];
    if ($user) {
        $user['progress']['placement'] = $placement;
        save_user($user);
    }
    send_json(200, ['placement' => $placement]);
}

if ($uriPath === '/api/leaderboard' && $method === 'GET') {
    $users = list_all_users();
    $board = [];
    foreach ($users as $u) {
        if (($u['role'] ?? 'student') === 'admin') continue;
        $board[] = [
            'name' => $u['name'],
            'xp' => compute_xp($u['progress']),
            'masteredCount' => count($u['progress']['mastered'] ?? []),
            'streak' => (int)($u['progress']['streak'] ?? 1),
            'level' => $u['progress']['placement']['level'] ?? 'B1 Foundation'
        ];
    }
    usort($board, fn($a, $b) => $b['xp'] <=> $a['xp']);
    send_json(200, ['leaderboard' => array_slice($board, 0, 15)]);
}

if ($uriPath === '/api/announcements' && $method === 'GET') {
    $ann = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'announcements.json', []);
    send_json(200, ['announcements' => $ann]);
}

if (str_starts_with($uriPath, '/api/admin/')) {
    $user = get_auth_user();
    if (!$user || $user['role'] !== 'admin') {
        send_json(403, ['error' => 'Chỉ Quản trị viên / Giáo viên mới có quyền truy cập.']);
    }
    if ($uriPath === '/api/admin/overview' && $method === 'GET') {
        $users = list_all_users();
        $students = [];
        foreach ($users as $u) {
            $students[] = [
                'id' => $u['id'],
                'name' => $u['name'],
                'email' => $u['email'],
                'role' => $u['role'],
                'targetBand' => $u['targetBand'],
                'xp' => compute_xp($u['progress']),
                'masteredCount' => count($u['progress']['mastered'] ?? []),
                'daysDone' => count($u['progress']['daysDone'] ?? []),
                'essaysCount' => count($u['progress']['essays'] ?? []),
                'streak' => (int)($u['progress']['streak'] ?? 1),
                'updatedAt' => $u['updatedAt']
            ];
        }
        $base = load_base_vocab();
        $center = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'center_vocab.json', []);
        send_json(200, [
            'stats' => [
                'totalUsers' => count($students),
                'baseVocabCount' => count($base),
                'centerVocabCount' => count($center),
                'dataDir' => get_data_dir()
            ],
            'students' => $students
        ]);
    }
    if ($uriPath === '/api/admin/vocab' && $method === 'POST') {
        $body = read_json_body();
        $word = trim((string)($body['word'] ?? ''));
        $vi = trim((string)($body['vi'] ?? ''));
        if (!$word || !$vi) send_json(400, ['error' => 'Thiếu từ tiếng Anh hoặc nghĩa tiếng Việt.']);
        $cvFile = get_data_dir() . DIRECTORY_SEPARATOR . 'center_vocab.json';
        $list = read_json_file($cvFile, []);
        $item = [
            'w' => (int)($body['w'] ?? 0),
            'word' => $word,
            'pos' => trim((string)($body['pos'] ?? 'academic')),
            'ipa' => trim((string)($body['ipa'] ?? '')),
            'en' => trim((string)($body['en'] ?? '')),
            'vi' => $vi,
            'ex_en' => trim((string)($body['ex_en'] ?? '')),
            'ex_vi' => trim((string)($body['ex_vi'] ?? ''))
        ];
        array_unshift($list, $item);
        atomic_write_json($cvFile, $list);
        send_json(201, ['ok' => true, 'count' => count($list), 'item' => $item]);
    }
    if ($uriPath === '/api/admin/announcements' && $method === 'POST') {
        $body = read_json_body();
        $title = trim((string)($body['title'] ?? ''));
        $content = trim((string)($body['content'] ?? ''));
        if (!$title || !$content) send_json(400, ['error' => 'Thiếu tiêu đề hoặc nội dung.']);
        $annFile = get_data_dir() . DIRECTORY_SEPARATOR . 'announcements.json';
        $list = read_json_file($annFile, []);
        array_unshift($list, ['id' => 'ann_' . time(), 'title' => $title, 'content' => $content, 'createdAt' => gmdate('c')]);
        $list = array_slice($list, 0, 20);
        atomic_write_json($annFile, $list);
        send_json(201, ['ok' => true, 'announcements' => $list]);
    }
}

$certsFile = get_data_dir() . DIRECTORY_SEPARATOR . 'certificates.json';
if ($uriPath === '/api/certificates/issue' && $method === 'POST') {
    $body = read_json_body();
    $user = get_auth_user((string)($body['token'] ?? ''));
    $code = strtoupper(trim((string)($body['code'] ?? '')));
    if (!$code) send_json(400, ['error' => 'Thiếu mã chứng nhận.']);
    $certs = read_json_file($certsFile, []);
    if (!is_array($certs)) $certs = [];
    $record = [
        'code' => $code,
        'userId' => $user ? $user['id'] : 'guest',
        'studentName' => mb_substr(trim((string)($body['studentName'] ?? ($user['name'] ?? 'Học viên HQMT'))), 0, 80),
        'level' => substr((string)($body['level'] ?? 'CEFR B1'), 0, 40),
        'masteredCount' => (int)($body['masteredCount'] ?? 0),
        'daysDone' => (int)($body['daysDone'] ?? 0),
        'xp' => (int)($body['xp'] ?? 0),
        'targetLevel' => substr((string)($body['targetLevel'] ?? 'CEFR B2'), 0, 30),
        'issueDate' => substr((string)($body['issueDate'] ?? date('d/m/Y')), 0, 30),
        'updatedAt' => gmdate('c')
    ];
    $certs = array_values(array_filter($certs, fn($c) => ($c['code'] ?? '') !== $code));
    array_unshift($certs, $record);
    atomic_write_json($certsFile, array_slice($certs, 0, 2000));
    send_json(200, ['ok' => true, 'certificate' => $record]);
}

if ($uriPath === '/api/certificates/lookup' && $method === 'GET') {
    $code = strtoupper(trim((string)($_GET['code'] ?? '')));
    if (!$code) send_json(400, ['error' => 'Vui lòng nhập mã chứng nhận.']);
    $certs = read_json_file($certsFile, []);
    $found = null;
    foreach ($certs as $c) {
        if (($c['code'] ?? '') === $code) { $found = $c; break; }
    }
    if (!$found) send_json(404, ['error' => 'Không tìm thấy mã chứng nhận này trên hệ thống.']);
    send_json(200, ['ok' => true, 'certificate' => $found]);
}

send_json(404, ['error' => 'API endpoint not found']);
