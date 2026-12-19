const $ = id => document.getElementById(id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
}[c]));
let db;
try {
  db = JSON.parse(localStorage.niden || 'null');
}
catch { }
;
db = db || {
  pet: {
    name: 'Niden',
    breed: '',
    birth: '',
    sex: '',
    weight: '',
    height: '',
    traits: '',
    likes: '',
    allergies: '',
    photo: ''
  },
  health: [],
  food: [],
  memories: [],
  cart: [],
  done: [],
  notified: []
};
const originalPhoto = 'images/niden.webp';
db.pet.photo = (!db.pet.photo || db.pet.photo.startsWith('data:image/webp;base64,UklGRs64AgBXRUJQVlA4IMK4AgAwEA6dASqABAAGPm02lEgkIyIjpnJ68IANiWlc0IlKjw//5zDfe') && db.pet.photo.length === 237879) ? originalPhoto : db.pet.photo;
db.posts = db.posts || [];
const save = () => localStorage.niden = JSON.stringify(db);
const pages = [
  'Genel Bakış',
  'Profil',
  'Sağlık & İlaç',
  'Beslenme',
  'Anılar',
  'Niden Loop',
  'Mağaza',
  'Bildirimler',
  'Niden’in Dünyası'
];
const icons = [
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#DCE9DC;color:#587A60\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 10 12 3l9 7v10h-6v-7H9v7H3z\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#EBDDD0;color:#9C7960\"><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21v-2a8 8 0 0 1 16 0v2\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#F4DEDA;color:#B66E68\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-5 5 3 12 8 16 5-4 13-11 8-16Z\"/><path d=\"M3 12h5l2-4 3 8 2-4h6\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#F3E5C9;color:#94702F\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 12h18l-3 7H6zM7 8h.01M12 5h.01M17 8h.01\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#F3E5C9;color:#94702F\"><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"6\" width=\"18\" height=\"15\" rx=\"3\"/><path d=\"m8 6 2-3h4l2 3\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#DCE7F0;color:#527A9A\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#E6DFF2;color:#80659D\"><svg viewBox=\"0 0 24 24\"><rect x=\"4\" y=\"7\" width=\"16\" height=\"14\" rx=\"2\"/><path d=\"M8 9V6a4 4 0 0 1 8 0v3\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#D2E6E9;color:#285A70\"><svg viewBox=\"0 0 24 24\"><path d=\"M5 17h14l-2-4V9a5 5 0 0 0-10 0v4zM10 21h4\"/></svg></span>",
  "<span class=\"ico\" aria-hidden=\"true\" style=\"background:#F4DEDA;color:#B66E68\"><svg viewBox=\"0 0 24 24\"><path d=\"M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8-1c-5 5 3 12 8 16 5-4 13-11 8-16Z\"/></svg></span>"
];
db.posts = Array.isArray(db.posts) ? db.posts : [];
if (!db.pet.photo)
    db.pet.photo = originalPhoto;
db.family = db.family || {
  anne: {},
  baba: {}
};
pages.push('Anne & Baba Profili');
icons.push('<span class="ico" aria-hidden="true" style="background:#E6DFF2;color:#80659D"><svg viewBox="0 0 24 24"><circle cx="8" cy="7" r="3"/><circle cx="17" cy="8" r="3"/><path d="M2 21v-3a6 6 0 0 1 12 0v3M15 13a6 6 0 0 1 7 6v2"/></svg></span>');
let page = 'Genel Bakış';
function toast(s) {
  $('toast').textContent = s;
  $('toast').style.display = 'block';
  setTimeout(() => $('toast').style.display = 'none', 3500);
}
function go(p) {
  page = p;
  render();
}
function field(n, l, v = '', type = 'text') {
  return `<label>${l}</label><input name="${n}" type="${type}" value="${esc(v)}">`;
}
function area(n, l, v = '') {
  return `<label>${l}</label><textarea name="${n}">${esc(v)}</textarea>`;
}
function card(t, b) {
  let i = /sağlık|ilaç|aşı/i.test(t) ? 2 : /anı/i.test(t) ? 4 : /loop|konum|güvenli|pil/i.test(t) ? 5 : /öğün|beslenme/i.test(t) ? 3 : /sepet/i.test(t) ? 6 : /hatırlatma/i.test(t) ? 7 : /kimlik|profil|kilo|boy/i.test(t) ? 1 : 0;
  return `<section class="card"><h3>${icons[i]}${t}</h3>${b}</section>`;
}
function form(id, b) {
  return `<form id="${id}">${b}<button>Kaydet</button></form>`;
}
function rows(a, kind) {
  return a.length ? a.map((x, i) => `<div class="line"><div><b>${esc(x.title)}</b><br><small>${esc(x.date || '')} ${esc(x.time || '')} ${esc(x.note || '')}</small>${x.file ? `<br><a href="${esc(x.file)}" download="${esc(x.filename)}">Ek dosya</a>` : ''}</div><button class="secondary" onclick="removeItem('${kind}',${i})">Sil</button></div>`).join('') : '<p class="muted">Henüz kayıt yok.</p>';
}
function removeItem(k, i) {
  db[k].splice(i, 1);
  save();
  render();
}
function bind(id, fn) {
  let f = $(id);
  if (f)
    f.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await fn(Object.fromEntries(new FormData(f)), f);
      save();
      render();
      toast('Kaydedildi.');
    }
    catch (err) {
      toast(err.message || 'Kayıt başarısız.');
    }
  };
}
function readFile(f) {
  return new Promise((res, rej) => {
    let r = new FileReader();
    r.onload = () => res(r.result);
    r.onerror = rej;
    r.readAsDataURL(f);
  });
}
function due() {
  return db.health.filter(x => x.date && x.time && !x.done && new Date(x.date + 'T' + x.time) <= new Date());
}
function legacyRenderNav() {
  const order = [
    1,
    2,
    4,
    9,
    6,
    3,
    5,
    8,
    7,
    0
  ];
  const labels = {
    0: 'Ana Sayfa',
    1: 'Niden',
    2: 'Sağlık',
    9: 'Ailem',
    8: 'Dünyam'
  };
  $('nav').innerHTML = order.map(i => `<button class="${pages[i] === page ? 'active' : ''}" onclick="go(pages[${i}])">${icons[i]}<span>${labels[i] || pages[i]}</span></button>`).join('');
  $('dock').innerHTML = [
    0,
    2,
    -1,
    8,
    1
  ].map(i => i === -1 ? '<button class="add" aria-label="Yeni kayıt ekle" onclick="quick(true)">+</button>' : `<button class="${pages[i] === page ? 'active' : ''}" onclick="go(pages[${i}])">${icons[i]}<span>${i === 1 ? 'Profil' : labels[i]}</span></button>`).join('');
}
function legacyQuick(open) {
  $('quick').hidden = !open;
  if (open)
    $('quickitems').innerHTML = [
    [
      2,
      'İlaç ekle',
      'İlaç'
    ],
    [
      2,
      'Aşı ekle',
      'Aşı'
    ],
    [
      3,
      'Öğün ekle',
      ''
    ],
    [
      4,
      'Anı ekle',
      ''
    ],
    [
      8,
      'Gönderi ekle',
      ''
    ]
  ].map(([i, t, type]) => `<button onclick="quickGo(${i},'${type}')">${icons[i]}${t}</button>`).join('');
}
function renderNav() {
  if (window.NidenReact)
    window.NidenReact.navigation(page);
else
    legacyRenderNav();
}
function quick(open) {
  $('quick').hidden = !open;
  if (open) {
    if (window.NidenReact)
        window.NidenReact.quickMenu();
    else
        legacyQuick(true);
  }
}
function quickGo(i, type) {
  quick(false);
  go(pages[i]);
  let f = $(i === 2 ? 'health' : i === 3 ? 'food' : i === 4 ? 'memory' : 'post');
  if (type && f)
    f.elements.type.value = type;
  if (f) {
    f.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
    f.querySelector('input:not([type=file]),textarea')?.focus();
  }
}
function bento() {
  return '<div class="bento">' + [
    [
      2,
      'Sağlık Takibi',
      'Aşılar ve ilaçlar'
    ],
    [
      4,
      'Anılar',
      'Birlikte güzel anlar'
    ],
    [
      3,
      'Beslenme',
      'Günlük öğünler'
    ],
    [
      5,
      'Niden Loop',
      'Konum ve güvenli alan'
    ]
  ].map(([i, t, d]) => `<button onclick="go(pages[${i}])">${icons[i]}<strong>${t}</strong><small>${d}</small></button>`).join('') + '</div>';
}
function render() {
  let p = db.pet;
  $('heading').textContent = page;
  $('count').textContent = due().length || '';
  renderNav();
  let c = $('content');
  c.before($('nav'));
  if (page === pages[0]) {
    c.innerHTML = `<div class="hero"><div><small>HER PATİ BİR HİKÂYE</small><h1>Merhaba, ${esc(p.name)}!</h1><p>Birlikte geçirdiğiniz her an değerli.</p><button onclick="go('Profil')">Profili düzenle</button> <button class="secondary" onclick="go(pages[9])">Ailem</button> <button class="secondary" onclick="go(pages[8])">Niden’in Dünyası</button></div><div class="pet">${p.photo ? `<img src="${esc(p.photo)}">` : '🐶'}</div></div><div id="homeNavSlot"></div>${bento()}<div class="grid">${card('Kilo', `<div class="value">${esc(p.weight || '—')} kg</div>`)}${card('Boy', `<div class="value">${esc(p.height || '—')} cm</div>`)}${card('Sağlık kayıtları', `<div class="value">${db.health.length}</div>`)}${card('Anılar', `<div class="value">${db.memories.length}</div>`)}</div><div class="grid">${card('Günlük bakım', [
      'Su kabını kontrol et',
      'Beslenme',
      'Yürüyüş',
      'Oyun zamanı'
    ].map((x, i) => `<div class="line"><span>${x}</span><button class="secondary" onclick="toggle(${i})">${db.done.includes(i) ? '✓ Tamam' : 'Yapılacak'}</button></div>`).join(''))}${card('Yaklaşan hatırlatmalar', db.health.filter(x => !x.done).slice(0, 4).map(x => `<div class="line">${esc(x.title)} <small>${esc(x.date)} ${esc(x.time)}</small></div>`).join('') || '<p class="muted">Sağlık bölümünden hatırlatma ekle.</p>')}${card('Niden Loop', '<p>Sevgin hep yanında.</p><div class="band"><div class="ring" style="--c:#c8b4a2"></div></div><button onclick="go(\'Niden Loop\')">Konum ekranı</button>')}</div>`;
    $('homeNavSlot').append($('nav'));
  }
else if (page === pages[1]) {
    c.innerHTML = card('Dijital kimlik', form('profile', `<div class="grid">${field('name', 'Evcil hayvanın adı', p.name)}${field('breed', 'Irk / tür', p.breed)}${field('birth', 'Doğum tarihi', p.birth, 'date')}${field('sex', 'Cinsiyet', p.sex)}${field('weight', 'Kilo (kg)', p.weight, 'number')}${field('height', 'Boy (cm)', p.height, 'number')}</div>${area('traits', 'Karakteri ve davranışları', p.traits)}${area('likes', 'Sevdiği oyunlar, oyuncaklar ve aktiviteler', p.likes)}${area('allergies', 'Alerjiler ve özel ihtiyaçlar', p.allergies)}<label>Profil fotoğrafı</label><input type="file" name="photo" accept="image/*">`));
    bind('profile', async (d) => {
      let photo = p.photo;
      if (d.photo.size && d.photo.size < 1500000)
        photo = await readFile(d.photo);
      db.pet = {
        ...p,
        ...d,
        photo
      };
    });

c.insertAdjacentHTML('beforeend', `
<div class="account-card">
<h2>Hesap Ayarları</h2>

    <button id="profileLoginBtn">
        Giriş Yap / Hesap Oluştur
    </button>

    <button id="profileLogoutBtn">
        Çıkış Yap
    </button>
</div>
`);

  }
else if (page === pages[2]) {
    c.innerHTML = `<div class="grid">${card('Yeni sağlık kaydı', form('health', `<label>Kayıt türü</label><select name="type"><option>İlaç</option><option>Aşı</option><option>Veteriner randevusu</option><option>Hastalık</option><option>Ölçüm</option></select>${field('title', 'Başlık / ilaç adı')}${field('date', 'Tarih', '', 'date')}${field('time', 'Saat', '', 'time')}${area('note', 'Veterinerin talimatı, doz veya notlar')}<label>Reçete / belge (en fazla 1 MB)</label><input name="attachment" type="file" accept="image/*,application/pdf">`))}${card('Sağlık geçmişi', rows(db.health, 'health'))}</div><p class="muted">İlaç ve aşı planını veterinerinizin talimatlarına göre girin. Hatırlatmalar uygulama açıkken çalışır.</p>`;
    bind('health', async (d) => {
      if (!d.title)
        return;
      let f = d.attachment;
      delete d.attachment;
      if (f.size && f.size <= 1000000) {
        d.file = await readFile(f);
        d.filename = f.name;
      }
      db.health.push({
        ...d,
        title: d.type + ' · ' + d.title,
        id: Date.now()
      });
    });
  }
else if (page === pages[3]) {
    c.innerHTML = `<div class="grid">${card('Beslenme planı', form('food', field('title', 'Mama / öğün') + field('time', 'Öğün saati', '', 'time') + area('note', 'Miktar, sevdiği veya kaçınması gereken yiyecekler')))}${card('Öğünler', rows(db.food, 'food'))}</div>`;
    bind('food', d => {
      if (d.title)
        db.food.push(d);
    });
  }
else if (page === pages[4]) {
    c.innerHTML = `<div class="grid">${card('Yeni anı', form('memory', field('title', 'Anının adı') + field('date', 'Tarih', '', 'date') + area('note', 'Hikâyeniz') + '<label>Fotoğraf (1 MB)</label><input type="file" name="photo" accept="image/*">'))}${card('Anı defteri', db.memories.map((x, i) => `<div class="line"><div>${x.photo ? `<img style="width:100%;max-width:230px;border-radius:12px" src="${esc(x.photo)}">` : ''}<h3>${esc(x.title)}</h3><small>${esc(x.date)}</small><p>${esc(x.note)}</p></div><button class="secondary" onclick="removeItem('memories',${i})">Sil</button></div>`).join('') || 'İlk anınızı ekleyin.')}</div>`;
    bind('memory', async (d) => {
      let f = d.photo;
      d.photo = f.size && f.size <= 1000000 ? await readFile(f) : '';
      if (d.title)
        db.memories.push(d);
    });
  }
else if (page === pages[5]) {
    c.innerHTML = card('Niden Loop · Konum önizlemesi', `<span class="tag">DEMO · Gerçek GPS bağlantısı yok</span><div class="map" style="margin:15px 0"><div class="zone">🐾</div></div><div class="grid">${card('Güvenli alan', 'Ev çevresi · Örnek 200 m')}${card('Pil', '%82 · Örnek veri')}</div><button onclick="toast('Demo: güvenli alan dışı uyarısı')">Uyarıyı test et</button> <button class="secondary" onclick="go('Mağaza')">Loop modelleri</button>`);
  }
else if (page === pages[6]) {
    c.innerHTML = '<p class="muted">Niden Loop — takı zarafetinde akıllı takip konsepti. Satış ve ödeme demo amaçlıdır.</p><div class="grid">' + [
      [
        'Pearl',
        '#e1d7c6'
      ],
      [
        'Rose',
        '#d9a4a9'
      ],
      [
        'Lilac',
        '#b6a6cf'
      ],
      [
        'Noir',
        '#333c3a'
      ]
    ].map(([n, col]) => card('Loop ' + n, `<div class="band"><div class="ring" style="--c:${col}"></div></div><p>Yumuşak, ayarlanabilir akıllı bant konsepti.</p><button onclick="addCart('${n}')">Sepete ekle</button>`)).join('') + '</div>' + card('Sepet', db.cart.map((x, i) => `<div class="line">Loop ${esc(x)}<button class="secondary" onclick="removeItem('cart',${i})">Sil</button></div>`).join('') || 'Sepetiniz boş.');
  }
else if (page === pages[8]) {
    social(c, p);
  }
else if (page === pages[9]) {
    family(c);
  }
else {
    c.innerHTML = card('Hatırlatma merkezi', '<button class="secondary" onclick="enableNotify()">Tarayıcı bildirimlerine izin ver</button><p class="muted">Uygulama açıkken zamanı gelen kayıtlar bildirilir.</p>' + db.health.map((x, i) => `<div class="line"><div><b>${esc(x.title)}</b><br><small>${esc(x.date)} ${esc(x.time)} · ${x.done ? 'Tamamlandı' : due().includes(x) ? 'Zamanı geldi' : 'Planlandı'}</small></div><button class="secondary" onclick="complete(${i})">${x.done ? 'Geri al' : 'Tamamla'}</button></div>`).join(''));
  }
}
function family(c) {
  c.innerHTML = `<div class="cover"><div><small>NIDEN'İN AİLESİ</small><h1>Anne & Baba Profili</h1><p>Bir ömür birlikte, bir aile olarak.</p><small>İsterseniz yalnızca bir profil doldurabilirsiniz.</small></div></div><div class="grid family-grid">${[
    'anne',
    'baba'
  ].map(k => {
    let a = db.family[k] || {}, title = k === 'anne' ? 'Anne' : 'Baba';
    return card(title, `<div class="family-avatar ${k}">${a.photo ? `<img src="${esc(a.photo)}" alt="${title}">` : '<svg viewBox="0 0 24 24" width="42" height="42" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 22v-2a8 8 0 0 1 16 0v2"/></svg>'}</div><h2 class="family-name">${esc(a.name || title)}</h2>` + form('family-' + k, field('name', 'Ad Soyad', a.name) + field('birth', 'Doğum Tarihi', a.birth, 'date') + field('phone', 'Telefon', a.phone, 'tel') + field('email', 'E-posta', a.email, 'email') + area('address', 'Adres', a.address) + field('job', 'Meslek', a.job) + `<label>Profil fotoğrafı (en fazla 1 MB)</label><input type="file" name="photo" accept="image/*"><label><input style="width:auto" type="checkbox" name="removePhoto"> Fotoğrafı kaldır</label>`));
  }).join('')}</div><p class="muted">Bu bilgiler yalnızca bu tarayıcıda saklanır; herkese açık değildir.</p>`;
  [
    'anne',
    'baba'
  ].forEach(k => bind('family-' + k, async (d) => {
    let old = db.family[k] || {}, f = d.photo, photo = d.removePhoto ? '' : old.photo || '';
    if (f.size) {
      if (f.size > 1000000)
        throw Error('Fotoğraf en fazla 1 MB olabilir.');
      if (!f.type.startsWith('image/'))
        throw Error('Bir resim seçin.');
      photo = await readFile(f);
    }
    delete d.removePhoto;
    db.family[k] = {
      ...d,
      photo
    };
  }));
}
function social(c, p) {
  c.innerHTML = `<div class="cover"><div class="pet"><img src="${esc(p.photo)}" alt="Niden"></div><div><small>BENİM KÜÇÜK DÜNYAM</small><h1>${esc(p.name)}</h1><p>${esc(p.bio || 'Her gün yeni bir pati hikâyesi.')}</p><small>${db.posts.length} gönderi</small></div></div><div class="grid">${card('Profil açıklaması', form('bio', area('bio', 'Biyografi', p.bio)))}${card('Yeni gönderi', form('post', area('caption', 'Açıklama') + '<label>Fotoğraf (en fazla 1 MB)</label><input type="file" name="photo" accept="image/*" required>'))}</div><p class="muted">Kişisel günlük · Gönderiler bu tarayıcıda saklanır; herkese açık değildir.</p>` + db.posts.map((x, i) => `<section class="card post"><h3>${esc(p.name)}</h3><small>${esc(x.date)}</small><img class="postphoto" src="${esc(x.photo)}" alt="Gönderi"><p>${esc(x.caption)}</p><button class="secondary" onclick="likePost(${i})">${x.liked ? '♥' : '♡'} ${x.liked ? 1 : 0} Beğeni</button><button class="secondary" onclick="sharePost(${i})">Paylaş</button><button class="secondary" onclick="removeItem('posts',${i})">Sil</button>${(x.comments || []).map(t => `<p>${esc(t)}</p>`).join('')}<form onsubmit="event.preventDefault();commentPost(${i},this)"><input name="comment" placeholder="Yorum yaz" required><button>Gönder</button></form></section>`).join('');
  bind('bio', d => {
    p.bio = d.bio;
  });
  bind('post', async (d) => {
    if (d.photo.size > 1000000) {
      throw Error('Fotoğraf çok büyük.');
    }
    db.posts.unshift({
      photo: await readFile(d.photo),
      caption: d.caption,
      date: new Date().toLocaleDateString('tr-TR'),
      comments: [],
      liked: false
    });
  });
}
function likePost(i) {
  db.posts[i].liked = !db.posts[i].liked;
  save();
  render();
}
function commentPost(i, f) {
  db.posts[i].comments.push(f.comment.value);
  save();
  render();
}
async function sharePost(i) {
  try {
    const x = db.posts[i], blob = await (await fetch(x.photo)).blob(), file = new File([
      blob
    ], 'niden.' + (blob.type.split('/')[1] || 'jpg'), {
      type: blob.type
    });
    if (navigator.canShare?.({
      files: [
        file
      ]
    })) {
      await navigator.share({
        files: [
          file
        ],
        text: x.caption
      });
    }
    else {
      let a = document.createElement('a');
      a.href = x.photo;
      a.download = file.name;
      a.click();
      toast('Fotoğraf indirildi.');
    }
  }
catch {
    toast('Paylaşım tamamlanamadı.');
  }
}
function toggle(i) {
  db.done = db.done.includes(i) ? db.done.filter(x => x !== i) : [
    ...db.done,
    i
  ];
  save();
  render();
}
function addCart(n) {
  db.cart.push(n);
  save();
  render();
  toast('Sepete eklendi');
}
function complete(i) {
  db.health[i].done = !db.health[i].done;
  save();
  render();
}
async function enableNotify() {
  if ('Notification' in window) {
    try {
      let p = await Notification.requestPermission();
      toast(p === 'granted' ? 'Bildirimler etkin.' : 'Tarayıcı izni verilmedi.');
    }
    catch {
      toast('Bu tarayıcıda desteklenmiyor.');
    }
  }
else
    toast('Bu tarayıcıda desteklenmiyor.');
}
setInterval(() => {
  due().forEach(x => {
    if (db.notified.includes(x.id))
    return;
    db.notified.push(x.id);
    toast('Hatırlatma: ' + x.title);
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('Niden • Hatırlatma', {
          body: x.title
        });
      }
    catch { }
    }
    save();
  });
  $('count').textContent = due().length || '';
}, 1000);
render();
setTimeout(() => {
  const el = $('splash');
  el.style.opacity = '0';
  setTimeout(() => el.remove(), 500);
}, 2800);
let lastPaw = 0;

document.addEventListener("mousemove", function(e) {
  if (Date.now() - lastPaw < 80) return;

  lastPaw = Date.now();

  const paw = document.createElement("span");

  paw.className = "paw-trail";
  paw.textContent = "🐾︎";
paw.style.color = "#79A9B6";

  paw.style.left = e.clientX + "px";
  paw.style.top = e.clientY + "px";

  document.body.appendChild(paw);

  setTimeout(function() {
    paw.remove();
  }, 1000);
});
function setTheme(theme) {
  document.body.classList.toggle("girl", theme === "girl");
}