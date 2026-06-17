<?php
// ═══════════════════════════════════════════════════════════════
//  نووری دڵ — api.php
//  PHP Backend — Database + API Endpoints
// ═══════════════════════════════════════════════════════════════

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST');

// ── Database Configuration ─────────────────────────────────────
define('DB_HOST',   'localhost');
define('DB_NAME',   'nura_dile');
define('DB_USER',   'root');       // ← بگۆڕە بۆ یوزەری خۆت
define('DB_PASS',   '');           // ← پاسوۆردت دابنێ
define('DB_CHARSET','utf8mb4');

// ── PDO Connection ─────────────────────────────────────────────
function getDB(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;
    $opts = [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
        PDO::MYSQL_ATTR_INIT_COMMAND => "SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci"
    ];
    $pdo = new PDO($dsn, DB_USER, DB_PASS, $opts);
    return $pdo;
}

// ── Router ─────────────────────────────────────────────────────
$action = $_GET['action'] ?? 'home';

switch ($action) {
    case 'surahs':        getSurahs();       break;
    case 'ayahs':         getAyahs();        break;
    case 'names':         getNamesOfAllah(); break;
    case 'zikr':          getZikr();         break;
    case 'duas':          getDuas();         break;
    case 'stories':       getStories();      break;
    case 'prayer_times':  getPrayerTimes();  break;
    case 'install_db':    installDB();       break;
    default: echo json_encode(['status'=>'ok','msg'=>'نووری دڵ API']);
}

// ═══════════════════════════════════════════════════════════════
//  DATABASE SETUP — Run once: api.php?action=install_db
// ═══════════════════════════════════════════════════════════════
function installDB(): void {
    $db = getDB();

    // Surahs table
    $db->exec("CREATE TABLE IF NOT EXISTS surahs (
        id          INT PRIMARY KEY,
        name_arabic VARCHAR(100) NOT NULL,
        name_kurdish VARCHAR(100) NOT NULL,
        name_english VARCHAR(100),
        total_verses INT DEFAULT 0,
        revelation   ENUM('مەکی','مەدەنی') DEFAULT 'مەکی',
        juz_start    TINYINT DEFAULT 1,
        created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Ayahs table
    $db->exec("CREATE TABLE IF NOT EXISTS ayahs (
        id           INT AUTO_INCREMENT PRIMARY KEY,
        surah_id     INT NOT NULL,
        ayah_num     INT NOT NULL,
        arabic_text  TEXT NOT NULL,
        kurdish_text TEXT,
        tafseer_ku   TEXT COMMENT 'تەفسیر بە کوردی',
        audio_url    VARCHAR(500),
        FOREIGN KEY (surah_id) REFERENCES surahs(id) ON DELETE CASCADE,
        INDEX idx_surah_ayah (surah_id, ayah_num)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Names of Allah
    $db->exec("CREATE TABLE IF NOT EXISTS names_of_allah (
        id          INT PRIMARY KEY AUTO_INCREMENT,
        num         TINYINT UNSIGNED NOT NULL,
        arabic      VARCHAR(100) NOT NULL,
        kurdish     VARCHAR(200) NOT NULL,
        meaning_ku  TEXT COMMENT 'مانا و تەفسیر بە کوردی',
        transliteration VARCHAR(100)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Zikr / Azkar
    $db->exec("CREATE TABLE IF NOT EXISTS azkar (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        category    ENUM('morning','evening','sleep','general','after_prayer') DEFAULT 'general',
        title_ku    VARCHAR(200) NOT NULL,
        arabic_text TEXT NOT NULL,
        kurdish_text TEXT NOT NULL,
        count       TINYINT DEFAULT 1,
        source_ref  VARCHAR(200),
        sort_order  INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Duas
    $db->exec("CREATE TABLE IF NOT EXISTS duas (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        category    VARCHAR(100),
        title_ku    VARCHAR(200) NOT NULL,
        arabic_text TEXT NOT NULL,
        kurdish_text TEXT NOT NULL,
        prophet     VARCHAR(100),
        source_ref  VARCHAR(200)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Prophet Stories
    $db->exec("CREATE TABLE IF NOT EXISTS stories (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        prophet_name VARCHAR(100) NOT NULL,
        title_ku    VARCHAR(200) NOT NULL,
        content_ku  LONGTEXT NOT NULL,
        quran_ref   VARCHAR(200),
        icon        VARCHAR(10) DEFAULT '🕌',
        sort_order  INT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Prayer times cache
    $db->exec("CREATE TABLE IF NOT EXISTS prayer_times_cache (
        id          INT AUTO_INCREMENT PRIMARY KEY,
        city        VARCHAR(100),
        country     VARCHAR(100),
        date_str    DATE NOT NULL,
        fajr        TIME,
        sunrise     TIME,
        dhuhr       TIME,
        asr         TIME,
        maghrib     TIME,
        isha        TIME,
        created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_city_date (city, date_str)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;");

    // Insert sample Surahs
    $surahs = [
        [1,  'الفاتحة',  'فاتیحە',    'The Opening',     7,  'مەکی'],
        [2,  'البقرة',   'مانگا',      'The Cow',         286,'مەدەنی'],
        [3,  'آل عمران', 'ئالی عیمران','Family of Imran',  200,'مەدەنی'],
        [36, 'يس',       'یاسین',      'Ya-Sin',          83, 'مەکی'],
        [55, 'الرحمن',   'ڕەحمان',     'The Beneficent',  78, 'مەدەنی'],
        [112,'الإخلاص',  'پاکی',       'Sincerity',       4,  'مەکی'],
        [113,'الفلق',    'بەیانی',     'The Daybreak',    5,  'مەکی'],
        [114,'الناس',    'خەڵک',       'Mankind',         6,  'مەکی'],
    ];
    $stmt = $db->prepare("INSERT IGNORE INTO surahs (id,name_arabic,name_kurdish,name_english,total_verses,revelation) VALUES (?,?,?,?,?,?)");
    foreach ($surahs as $s) $stmt->execute($s);

    // Insert Fatiha
    $db->exec("INSERT IGNORE INTO ayahs (surah_id,ayah_num,arabic_text,kurdish_text,tafseer_ku) VALUES
    (1,1,'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ','بە ناوی خودای بەخشندەی گەورە و مهربانی جار جار','بیسمیللاه دەستپێکی هەموو چاکەکانە'),
    (1,2,'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ','ستایش بۆ خودا خوداوەندی جیهانیان','ستایشی تەواو تەنها بۆ خودای گەورەیە'),
    (1,3,'الرَّحْمَٰنِ الرَّحِيمِ','بەخشندەی گەورە مهربانی جار جار','ڕەحمان و ڕەحیم دوو ناوی بەخشندەیی خودان'),
    (1,4,'مَالِكِ يَوْمِ الدِّينِ','خاوەنی ڕۆژی دادگایی','خودا تەنها خاوەنی ئەو ڕۆژەیە'),
    (1,5,'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ','تەنها تۆ دەپەرستین تەنها لەتۆ یارمەتی دەخوازین','ئەمە بنچینەی یەکپارچەیی بۆ خودایە'),
    (1,6,'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ','بمانخەرەشێنە ڕێگای ڕاست','گرنگترین دوعای بەنده'),
    (1,7,'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ','ڕێگای ئەوانەی نیعمەتت لەسەریانە','ڕێگای پێغەمبەران و ڕاستکاران')
    ;");

    echo json_encode(['status'=>'success','msg'=>'دیتابەیس دروست کرا! ✅']);
}

// ═══════════════════════════════════════════════════════════════
//  GET ENDPOINTS
// ═══════════════════════════════════════════════════════════════

function getSurahs(): void {
    $db   = getDB();
    $stmt = $db->query("SELECT * FROM surahs ORDER BY id");
    echo json_encode(['status'=>'ok','data'=>$stmt->fetchAll()]);
}

function getAyahs(): void {
    $db       = getDB();
    $surahId  = (int)($_GET['surah'] ?? 1);
    $stmt     = $db->prepare("SELECT * FROM ayahs WHERE surah_id=? ORDER BY ayah_num");
    $stmt->execute([$surahId]);
    $ayahs    = $stmt->fetchAll();
    echo json_encode(['status'=>'ok','surah_id'=>$surahId,'data'=>$ayahs]);
}

function getNamesOfAllah(): void {
    $db   = getDB();
    $stmt = $db->query("SELECT * FROM names_of_allah ORDER BY num");
    $names = $stmt->fetchAll();
    if (empty($names)) {
        // Return static if DB empty
        echo json_encode(['status'=>'ok','source'=>'static','data'=>[]]);
        return;
    }
    echo json_encode(['status'=>'ok','data'=>$names]);
}

function getZikr(): void {
    $db       = getDB();
    $category = $_GET['category'] ?? 'morning';
    $allowed  = ['morning','evening','sleep','general','after_prayer'];
    if (!in_array($category,$allowed)) $category = 'morning';
    $stmt = $db->prepare("SELECT * FROM azkar WHERE category=? ORDER BY sort_order,id");
    $stmt->execute([$category]);
    echo json_encode(['status'=>'ok','category'=>$category,'data'=>$stmt->fetchAll()]);
}

function getDuas(): void {
    $db   = getDB();
    $cat  = $_GET['category'] ?? null;
    if ($cat) {
        $stmt = $db->prepare("SELECT * FROM duas WHERE category=? ORDER BY id");
        $stmt->execute([$cat]);
    } else {
        $stmt = $db->query("SELECT * FROM duas ORDER BY id");
    }
    echo json_encode(['status'=>'ok','data'=>$stmt->fetchAll()]);
}

function getStories(): void {
    $db   = getDB();
    $stmt = $db->query("SELECT * FROM stories ORDER BY sort_order,id");
    echo json_encode(['status'=>'ok','data'=>$stmt->fetchAll()]);
}

function getPrayerTimes(): void {
    $city    = $_GET['city']    ?? 'Sulaymaniyah';
    $country = $_GET['country'] ?? 'IQ';
    $method  = 3; // MWL
    $date    = date('d-m-Y');

    // Check cache
    $db   = getDB();
    $stmt = $db->prepare("SELECT * FROM prayer_times_cache WHERE city=? AND date_str=CURDATE() LIMIT 1");
    $stmt->execute([$city]);
    $cached = $stmt->fetch();
    if ($cached) { echo json_encode(['status'=>'ok','source'=>'cache','data'=>$cached]); return; }

    // Fetch from Aladhan API
    $url  = "https://api.aladhan.com/v1/timingsByCity/{$date}?city={$city}&country={$country}&method={$method}";
    $json = @file_get_contents($url);
    if (!$json) { echo json_encode(['status'=>'error','msg'=>'API بەردەست نییە']); return; }
    $resp = json_decode($json, true);
    if ($resp['code'] !== 200) { echo json_encode(['status'=>'error','msg'=>'شار نەدۆزرایەوە']); return; }

    $t   = $resp['data']['timings'];
    $ins = $db->prepare("INSERT INTO prayer_times_cache (city,country,date_str,fajr,sunrise,dhuhr,asr,maghrib,isha)
                         VALUES (?,?,CURDATE(),?,?,?,?,?,?)");
    $ins->execute([$city,$country,$t['Fajr'],$t['Sunrise'],$t['Dhuhr'],$t['Asr'],$t['Maghrib'],$t['Isha']]);

    echo json_encode(['status'=>'ok','source'=>'api','data'=>[
        'fajr'=>$t['Fajr'],'sunrise'=>$t['Sunrise'],
        'dhuhr'=>$t['Dhuhr'],'asr'=>$t['Asr'],
        'maghrib'=>$t['Maghrib'],'isha'=>$t['Isha']
    ]]);
}