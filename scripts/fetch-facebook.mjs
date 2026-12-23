// Бүүвэй брэнд: Facebook пэйжийн сүүлийн постуудыг татаж news-fb.json болгоно.
// GitHub Actions дээр ажиллана. Token-ийг FB_PAGE_TOKEN нууц хувьсагчаас уншина.
import { readFile, writeFile } from 'node:fs/promises';

const TOKEN = process.env.FB_PAGE_TOKEN;
const OUT = 'news-fb.json';
const LIMIT = 6;

if (!TOKEN) {
  console.error('FB_PAGE_TOKEN тохируулагдаагүй байна (Settings → Secrets → Actions).');
  process.exit(1);
}

const fields = [
  'message',
  'created_time',
  'permalink_url',
  'full_picture',
  'attachments{media_type,type}'
].join(',');

const url = 'https://graph.facebook.com/me/posts?fields=' + encodeURIComponent(fields) +
  '&limit=25&access_token=' + encodeURIComponent(TOKEN);

const res = await fetch(url);
const body = await res.json();
if (!res.ok || body.error) {
  console.error('Facebook API алдаа:', JSON.stringify(body.error || body));
  process.exit(1);
}

const posts = (body.data || [])
  .filter((p) => p.full_picture && p.permalink_url)
  .slice(0, LIMIT)
  .map((p) => {
    const att = (p.attachments && p.attachments.data && p.attachments.data[0]) || {};
    const kind = String(att.media_type || att.type || '').toLowerCase();
    return {
      id: p.id,
      date: p.created_time,
      text: (p.message || '').trim(),
      image: p.full_picture,
      link: p.permalink_url,
      video: kind.includes('video')
    };
  });

if (!posts.length) {
  console.log('Зурагтай пост олдсонгүй, файл өөрчлөхгүй.');
  process.exit(0);
}

// Пост өөрчлөгдөөгүй бол өдөрт нэг л удаа (зургийн холбоосыг шинэчлэх зорилгоор) хадгална.
let prev = null;
try { prev = JSON.parse(await readFile(OUT, 'utf8')); } catch { /* анх удаа */ }
const sig = (list) => JSON.stringify(list.map((p) => [p.id, p.text]));
const ageHours = prev && prev.updated ? (Date.now() - Date.parse(prev.updated)) / 36e5 : Infinity;
if (prev && sig(prev.posts || []) === sig(posts) && ageHours < 20) {
  console.log('Шинэ пост алга, файл өөрчлөхгүй.');
  process.exit(0);
}

await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), posts }, null, 2) + '\n');
console.log('news-fb.json шинэчлэгдлээ:', posts.length, 'пост');
