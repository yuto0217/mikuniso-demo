/**
 * データベース（D1）のテーブル。初回のアクセスで作る（すでにあれば何もしない）。
 * 既存のテーブルに列を足すときは、下の statements の最後に ALTER TABLE を追記する（書き換えない）。
 */
const statements = [
  `CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'confirmed',
    plan_id TEXT NOT NULL,
    room_type TEXT NOT NULL,
    check_in TEXT NOT NULL,
    check_out TEXT NOT NULL,
    guests INTEGER NOT NULL,
    total_price INTEGER NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    arrival TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL DEFAULT '',
    lang TEXT NOT NULL DEFAULT 'ja',
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    cancelled_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_bookings_room_dates ON bookings (room_type, status, check_in, check_out)`,
  `CREATE TABLE IF NOT EXISTS closed_dates (date TEXT PRIMARY KEY)`,

  // 宿泊プラン（宿の方が管理画面で変える）。削除はせず active = 0 で非表示にする（過去の予約が plan_id で参照するため）
  `CREATE TABLE IF NOT EXISTS plans (
    id TEXT PRIMARY KEY,
    room_type TEXT NOT NULL,
    price INTEGER NOT NULL,
    name_ja TEXT NOT NULL, name_en TEXT, name_zh TEXT, name_ko TEXT,
    desc_ja TEXT NOT NULL DEFAULT '', desc_en TEXT, desc_zh TEXT, desc_ko TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,
    active INTEGER NOT NULL DEFAULT 1,
    updated_at TEXT
  )`,
  // 最初から入れておくプラン（公式サイトの料金表、令和7年10月改定の平日の料金。税別の料金に消費税10%を足した。すでにあれば何もしない。宿の方が変えた内容は上書きしない）
  `INSERT OR IGNORE INTO plans (id, room_type, price, name_ja, name_en, desc_ja, desc_en, sort_order) VALUES
    ('dinner', 'washitsu', 9900, '1泊2食付き', 'Dinner and breakfast',
      '夕食・朝食付きのプランです。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。',
      'Includes dinner and breakfast. The price is per adult on weekdays (it differs on days before holidays and over the New Year).', 10),
    ('breakfast', 'washitsu', 8800, '1泊朝食付き', 'Bed and breakfast',
      '朝食付きのプランです。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。',
      'Includes breakfast. The price is per adult on weekdays (it differs on days before holidays and over the New Year).', 20)`,
  // 2026-12-05：1泊2食付きの説明からこしひかりの文を外した（お料理のページに書いている）。宿の方が書き換えた説明は変えない
  `UPDATE plans SET desc_ja = '夕食・朝食付きのプランです。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。' WHERE id = 'dinner' AND desc_ja = '夕食・朝食付きのプランです。魚沼産こしひかりを宿で精米してお出しします。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。'`,
  `UPDATE plans SET desc_en = 'Includes dinner and breakfast. The price is per adult on weekdays (it differs on days before holidays and over the New Year).' WHERE id = 'dinner' AND desc_en = 'Includes dinner and breakfast, with Uonuma Koshihikari rice milled at the inn. The price is per adult on weekdays (it differs on days before holidays and over the New Year).'`,
  // 2026-12-21：プランの説明を短くした（料金の決まりは宿泊プランのページの注に書く。休前日の料金は予約の合計に入るようにした）。宿の方が書き換えた説明は変えない
  `UPDATE plans SET desc_ja = 'ご夕食とご朝食が付きます。' WHERE id = 'dinner' AND desc_ja = '夕食・朝食付きのプランです。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。'`,
  `UPDATE plans SET desc_en = 'Includes dinner and breakfast.' WHERE id = 'dinner' AND desc_en = 'Includes dinner and breakfast. The price is per adult on weekdays (it differs on days before holidays and over the New Year).'`,
  `UPDATE plans SET desc_ja = 'ご朝食が付きます。' WHERE id = 'breakfast' AND desc_ja = '朝食付きのプランです。料金は平日の大人1名の料金です（休前日・年末年始は異なります）。'`,
  `UPDATE plans SET desc_en = 'Includes breakfast.' WHERE id = 'breakfast' AND desc_en = 'Includes breakfast. The price is per adult on weekdays (it differs on days before holidays and over the New Year).'`,

  // お知らせ（写真は下の images テーブルに保存し、image_key にそのキーを入れる）
  `CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    title_ja TEXT NOT NULL, title_en TEXT, title_zh TEXT, title_ko TEXT,
    body_ja TEXT NOT NULL, body_en TEXT, body_zh TEXT, body_ko TEXT,
    image_key TEXT,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_news_published_date ON news (published, date)`,

  // お知らせの写真（ブラウザで縮小した WebP など。D1 の1件あたりの上限は 2MB なので、1.5MB までにしている）
  `CREATE TABLE IF NOT EXISTS images (
    key TEXT PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
]

let ready: Promise<unknown> | null = null

export function ensureSchema(db: D1Database) {
  ready ??= db.batch(statements.map((sql) => db.prepare(sql))).catch((err) => {
    ready = null // 失敗したら次のアクセスでやり直す
    throw err
  })
  return ready
}
