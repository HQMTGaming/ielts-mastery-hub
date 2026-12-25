<?php
declare(strict_types=1);

const CURRENT_SCHEMA_VERSION = 4;

function get_data_dir(): string {
    $env = getenv('DATA_DIR');
    if ($env && strlen(trim($env)) > 0) {
        return rtrim($env, "/\\");
    }
    $parentNew = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'hqmt-english-data';
    $parentLegacy = dirname(__DIR__, 2) . DIRECTORY_SEPARATOR . 'ielts-hub-data';
    $target = (is_dir($parentLegacy) && !is_dir($parentNew)) ? $parentLegacy : $parentNew;
    if (@is_dir($target) || @mkdir($target, 0755, true)) {
        if (is_writable($target)) return $target;
    }
    $fallback = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage-data';
    if (!is_dir($fallback)) @mkdir($fallback, 0755, true);
    return $fallback;
}

function get_app_secret(): string {
    $env = getenv('APP_SECRET');
    return ($env && strlen($env) > 8) ? $env : 'hqmt-english-hub-secret-key-change-in-prod';
}

function ensure_dirs(): void {
    $base = get_data_dir();
    $dirs = [
        $base,
        $base . DIRECTORY_SEPARATOR . 'users',
        $base . DIRECTORY_SEPARATOR . 'backups',
    ];
    foreach ($dirs as $d) {
        if (!is_dir($d)) @mkdir($d, 0755, true);
    }
    $idx = $base . DIRECTORY_SEPARATOR . 'users_index.json';
    if (!file_exists($idx)) atomic_write_json($idx, new stdClass());

    $cv = $base . DIRECTORY_SEPARATOR . 'center_vocab.json';
    if (!file_exists($cv)) atomic_write_json($cv, []);

    $ann = $base . DIRECTORY_SEPARATOR . 'announcements.json';
    if (!file_exists($ann)) {
        atomic_write_json($ann, [[
            'id' => 'welcome-1',
            'title' => 'Chào mừng đến với HQMT • English Hub',
            'content' => 'Mọi tiến độ học tập của bạn được tự động đồng bộ theo thời gian thực lên máy chủ. Hãy làm bài Kiểm tra đầu vào để nhận lộ trình riêng!',
            'createdAt' => gmdate('c')
        ]]);
    }
}

function atomic_write_json(string $path, $data): void {
    $dir = dirname($path);
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
    $tmp = $path . '.tmp.' . getmypid() . '.' . mt_rand(1000, 9999);
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    file_put_contents($tmp, $json, LOCK_EX);
    rename($tmp, $path);
}

function read_json_file(string $path, $fallback) {
    if (!file_exists($path)) return $fallback;
    $raw = file_get_contents($path);
    if ($raw === false) return $fallback;
    $decoded = json_decode($raw, true);
    return $decoded === null ? $fallback : $decoded;
}

function default_progress(): array {
    $today = gmdate('Y-m-d');
    return [
        'mastered' => [],
        'bookmarks' => [],
        'daysDone' => [],
        'bestQuiz' => 0,
        'speakingScores' => [],
        'speechRate' => 0.9,
        'voiceURI' => '',
        'darkMode' => false,
        'streak' => 1,
        'lastStudyDate' => $today,
        'customWords' => [],
        'weakWords' => [],
        'wordNotes' => new stdClass(),
        'examDate' => '',
        'dailyGoal' => 3,
        'todayCount' => 0,
        'todayDate' => $today,
        'srsDue' => new stdClass(),
        'blitzBest' => 0,
        'activityLog' => new stdClass(),
        'essays' => [],
        'grammarDone' => [],
        'readingDone' => [],
        'missionsDone' => new stdClass(),
        'placement' => [
            'completed' => false,
            'level' => 'B1 Foundation',
            'score' => 0,
            'recommendedBand' => '5.5'
        ]
    ];
}

function migrate_user_record(array $user): array {
    $base = default_progress();
    $cur = isset($user['progress']) && is_array($user['progress']) ? $user['progress'] : [];
    $merged = array_merge($base, $cur);

    foreach (['mastered','bookmarks','daysDone','speakingScores','customWords','weakWords','essays','grammarDone','readingDone'] as $arrKey) {
        if (!isset($merged[$arrKey]) || !is_array($merged[$arrKey])) $merged[$arrKey] = [];
    }
    foreach (['wordNotes','srsDue','activityLog','missionsDone'] as $objKey) {
        if (!isset($merged[$objKey]) || !is_array($merged[$objKey])) $merged[$objKey] = [];
    }
    if (!isset($merged['placement']) || !is_array($merged['placement'])) {
        $merged['placement'] = $base['placement'];
    }

    return [
        'id' => $user['id'],
        'email' => $user['email'],
        'name' => $user['name'] ?? 'Học viên',
        'role' => ($user['role'] ?? 'student') === 'admin' ? 'admin' : 'student',
        'targetBand' => $user['targetBand'] ?? '7.0',
        'passwordHash' => $user['passwordHash'],
        'twoFactorEnabled' => !empty($user['twoFactorEnabled']),
        'twoFactorSecret' => (string)($user['twoFactorSecret'] ?? ''),
        'pendingTwoFactorSecret' => (string)($user['pendingTwoFactorSecret'] ?? ''),
        'securityLogs' => is_array($user['securityLogs'] ?? null) ? $user['securityLogs'] : [],
        'securityAlerts' => is_array($user['securityAlerts'] ?? null) ? $user['securityAlerts'] : [],
        'schemaVersion' => CURRENT_SCHEMA_VERSION,
        'createdAt' => $user['createdAt'] ?? gmdate('c'),
        'updatedAt' => gmdate('c'),
        'progress' => $merged
    ];
}

function get_user_by_id(string $id): ?array {
    $file = get_data_dir() . DIRECTORY_SEPARATOR . 'users' . DIRECTORY_SEPARATOR . $id . '.json';
    $user = read_json_file($file, null);
    if (!$user || !is_array($user)) return null;
    if (($user['schemaVersion'] ?? 0) < CURRENT_SCHEMA_VERSION) {
        $user = migrate_user_record($user);
        atomic_write_json($file, $user);
    }
    return $user;
}

function get_user_by_email(string $email): ?array {
    $norm = strtolower(trim($email));
    $idx = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'users_index.json', []);
    if (!isset($idx[$norm])) return null;
    return get_user_by_id($idx[$norm]);
}

function create_user(string $email, string $password, string $name, string $role = 'student', string $targetBand = '7.0'): array {
    ensure_dirs();
    $norm = strtolower(trim($email));
    $idxFile = get_data_dir() . DIRECTORY_SEPARATOR . 'users_index.json';
    $idx = read_json_file($idxFile, []);
    if (isset($idx[$norm])) {
        throw new RuntimeException('EMAIL_EXISTS');
    }
    $id = 'u_' . bin2hex(random_bytes(8));
    $user = migrate_user_record([
        'id' => $id,
        'email' => $norm,
        'name' => mb_substr(trim($name ?: 'Học viên'), 0, 60),
        'role' => $role,
        'targetBand' => $targetBand,
        'passwordHash' => password_hash($password, PASSWORD_DEFAULT),
        'createdAt' => gmdate('c')
    ]);
    atomic_write_json(get_data_dir() . DIRECTORY_SEPARATOR . 'users' . DIRECTORY_SEPARATOR . $id . '.json', $user);
    $idx[$norm] = $id;
    atomic_write_json($idxFile, $idx);
    return $user;
}

function save_user(array $user): array {
    $migrated = migrate_user_record($user);
    atomic_write_json(get_data_dir() . DIRECTORY_SEPARATOR . 'users' . DIRECTORY_SEPARATOR . $migrated['id'] . '.json', $migrated);
    return $migrated;
}

function list_all_users(): array {
    ensure_dirs();
    $idx = read_json_file(get_data_dir() . DIRECTORY_SEPARATOR . 'users_index.json', []);
    $out = [];
    foreach ($idx as $id) {
        $u = get_user_by_id($id);
        if ($u) $out[] = $u;
    }
    return $out;
}

function compute_xp(array $p): int {
    $m = isset($p['mastered']) && is_array($p['mastered']) ? count($p['mastered']) : 0;
    $d = isset($p['daysDone']) && is_array($p['daysDone']) ? count($p['daysDone']) : 0;
    $s = isset($p['speakingScores']) && is_array($p['speakingScores']) ? count($p['speakingScores']) : 0;
    $e = isset($p['essays']) && is_array($p['essays']) ? count($p['essays']) : 0;
    $q = (int)($p['bestQuiz'] ?? 0);
    return ($m * 10) + ($d * 25) + ($s * 5) + ($e * 20) + (int)round($q / 2);
}

function ensure_default_admin(): void {
    ensure_dirs();
    $email = strtolower(getenv('ADMIN_EMAIL') ?: 'admin@hqmthub.local');
    $pass = getenv('ADMIN_PASSWORD') ?: 'Admin@2026!';
    if (!get_user_by_email($email)) {
        try {
            create_user($email, $pass, 'Quản trị HQMT • English Hub', 'admin', '8.5');
        } catch (Throwable $e) {}
    }
}
