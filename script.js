const $ = (selector) => document.querySelector(selector);

const USER = {
  names: ['anas', 'anas.khan@student.edu'],
  pass: 'Anas@123'
};

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem('sp2_' + key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const save = (key, value) => {
  try {
    localStorage.setItem('sp2_' + key, JSON.stringify(value));
  } catch {}
};

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

const today = () =>
  new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

const clock = () =>
  new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

const card = (title, body, extra = '') => `
  <div class="card ${extra}">
    <h2>${title}</h2>
    ${body}
  </div>`;

const rows = (list) =>
  list.map(([title, detail, side = '', type = '']) => `
    <div class="row">
      <div>
        <b>${title}</b>
        <small>${detail}</small>
      </div>
      <span class="${type}">${side}</span>
    </div>`).join('');

const table = (head, data) => `
  <div class="scroll">
    <table>
      <tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>
      ${data.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
    </table>
  </div>`;

const bar = (name, value) => `
  <div>${name}: <b>${value}%</b></div>
  <div class="bar"><i style="width: ${value}%"></i></div>`;

const courses = [
  ['Computer Science', 'Ms. Sara', 91, 4],
  ['Mathematics', 'Sir Bilal', 78, 4],
  ['Physics', 'Sir Hamza', 70, 3],
  ['English', 'Ms. Hina', 84, 2]
];

const books = [
  ['Clean Code', 'Robert C. Martin'],
  ['Eloquent JavaScript', 'Marijn Haverbeke'],
  ['Atomic Habits', 'James Clear'],
  ['Introduction to Algorithms', 'Cormen']
];

const tasks = [
  ['Physics lab report', 'Due tomorrow'],
  ['Calculus worksheet', 'Due 16 Dec']
];

const notices = [
  ['Winter break', 'Starts 24 December'],
  ['Library books', 'Return by Friday'],
  ['Fee challan', 'January challan is ready']
];

const contacts = [
  ['hamza', 'Sir Hamza', 'Teacher, Physics', 'Please submit your lab report on time.', '10:30 AM', 1],
  ['sara', 'Ms. Sara', 'Teacher, Computer Science', 'Great work on your portfolio.', '9:15 AM', 0],
  ['bilal', 'Sir Bilal', 'Teacher, Mathematics', 'Revise integration for Monday.', 'Yesterday', 0],
  ['hina', 'Ms. Hina', 'Teacher, English', 'Your essay draft is checked.', 'Yesterday', 0],
  ['admin', 'College Admin', 'Administration', 'January fee challan is now available.', 'Friday', 1],
  ['hassan', 'Hassan', 'Friend', 'Can you share the CS notes?', '8:40 AM', 2],
  ['zain', 'Zain', 'Friend', 'Library at 2?', 'Yesterday', 0],
  ['usman', 'Usman', 'Friend', 'Did you finish the worksheet?', 'Thursday', 0]
];

let active = 'hamza';
let timer;

const gradePoint = (marks) => {
  if (marks >= 85) return 4;
  if (marks >= 80) return 3.7;
  if (marks >= 75) return 3.3;
  if (marks >= 70) return 3;
  return 2;
};

const chats = () =>
  load('chats', Object.fromEntries(
    contacts.map((c) => [c[0], [{ text: c[3], time: c[4], me: false }]])
  ));

const unread = (contact) =>
  load('read', []).includes(contact[0]) ? 0 : contact[5];

const initials = (name) =>
  name.split(' ').map((word) => word[0]).join('').slice(0, 2);

const pending = () =>
  tasks.filter((task) => !load('done', []).some((d) => d.name === task[0]));

const pages = {
  'Dashboard': () => {
    const classes = [
      ['Mathematics', 8, 9],
      ['Physics', 9, 10],
      ['Computer Science', 10, 11],
      ['English', 11, 12]
    ];
    const next = classes.findIndex((c) => c[2] > new Date().getHours());

    const hero = classes.map(([name, start, end], i) => `
      <div class="period ${i === next ? 'next' : ''}">
        <b>${name}</b>
        <small>${start}:00 to ${end}:00</small>
      </div>`).join('');

    const attendance = `
      <div class="ring" role="img" aria-label="93 percent attendance">
        <b class="big">93%</b>
      </div>
      <small class="ring-note">86 present, 7 absent, 5 late</small>`;

    return `
      <div class="hero">${hero}</div>
      <div class="flex">
        ${card('Due soon', rows(pending()) || '<p>All assignments submitted.</p>', 'wide')}
        ${card('Attendance', attendance)}
      </div>
      <div class="flex">
        ${card('Subject progress', courses.map((c) => bar(c[0], c[2])).join(''), 'wide')}
        ${card('Announcements', rows(notices))}
      </div>`;
  },

  'My Profile': () => {
    const profile = load('profile', { name: 'Anas Khan', email: USER.names[1], phone: '' });

    return card('Personal information', `
      <form id="profile">
        <label>
          Full name
          <input class="field" name="name" value="${esc(profile.name)}" required>
        </label>
        <label>
          Email
          <input class="field" name="email" type="email" value="${esc(profile.email)}" required>
        </label>
        <label>
          Phone
          <input class="field" name="phone" type="tel" value="${esc(profile.phone)}">
        </label>
        <button class="btn primary">Save changes</button>
      </form>`);
  },

  'My Courses': () => {
    const list = courses.map(([name, teacher, progress, hours]) =>
      card(name, `
        <small>${teacher}, ${hours} credit hours</small>
        <br>
        ${bar('Progress', progress)}`)
    ).join('');

    return `<div class="flex">${list}</div>`;
  },

  'Class Schedule': () =>
    card('Weekly timetable', table(
      ['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      [
        ['8:00', 'Maths', 'CS', 'Maths', 'English', 'CS'],
        ['9:00', 'Physics', 'Maths', 'CS', 'Physics', 'Maths'],
        ['10:00', 'CS', 'English', 'Physics', 'CS', 'Physics'],
        ['11:00', 'English', 'Physics', 'English', 'Maths', 'English']
      ]
    )),

  'Attendance': () => {
    let cells = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
      .map((day) => `<b>${day}</b>`)
      .join('') + '<i></i>';

    for (let d = 1; d <= 31; d++) {
      let mark = 'p';
      if (d % 7 === 5 || d % 7 === 6 || d > 11) mark = '';
      else if (d === 3) mark = 'a';
      else if (d === 8) mark = 'l';
      cells += `<span class="${mark}">${d}</span>`;
    }

    const leaves = load('leaves', []).map((leave) =>
      [esc(leave.date), esc(leave.reason), 'Pending', 'bad']
    );

    const calendar = `
      <div class="cal">${cells}</div>
      <br>
      <small>Green: present, red: absent, yellow: late</small>`;

    const form = `
      <form id="leave">
        <label>
          Date
          <input class="field" name="date" type="date" required>
        </label>
        <label>
          Reason
          <textarea class="field" name="reason" required></textarea>
        </label>
        <button class="btn primary">Send request</button>
      </form>`;

    return `
      <div class="flex">
        ${card('December 2026', calendar, 'wide')}
        ${card('Apply for leave', form)}
      </div>
      ${card('My leave requests', rows(leaves) || '<p>No requests yet. Send one above.</p>')}`;
  },

  'Assignments': () => {
    const open = pending().map(([name, due]) => `
      <form class="row assign" data-name="${name}">
        <div>
          <b>${name}</b>
          <small>${due}</small>
        </div>
        <input type="file" name="file" accept=".pdf,.docx" required>
        <button class="btn primary">Submit</button>
      </form>`).join('');

    const history = load('done', []).map((d) =>
      [d.name, esc(d.file), 'Sent ' + d.date, 'ok']
    );

    return card('My assignments', open || '<p>All assignments submitted.</p>')
      + card('Submission history', rows(history) || '<p>Nothing submitted yet.</p>');
  },

  'Examinations': () =>
    card('Exam schedule', table(
      ['Subject', 'Date', 'Time', 'Room'],
      [
        ['Computer Science', '21 Dec', '9:00 AM', 'Lab 2'],
        ['Mathematics', '22 Dec', '9:00 AM', 'Hall A'],
        ['Physics', '23 Dec', '9:00 AM', 'Hall B']
      ]
    )),

  'Results & Grades': () => {
    const hours = courses.reduce((sum, c) => sum + c[3], 0);
    const gpa = courses.reduce((sum, c) => sum + gradePoint(c[2]) * c[3], 0) / hours;
    const result = courses.map((c) => [c[0], c[2], gradePoint(c[2]).toFixed(1)]);

    return card('GPA', `<div class="big">${gpa.toFixed(2)} / 4.00</div>`)
      + card('Result card', `
        ${table(['Subject', 'Marks', 'Grade points'], result)}
        <br>
        <button class="btn primary" data-act="print">Print result card</button>`);
  },

  'Library': () =>
    card('Book catalog', `
      <input class="field" id="bookSearch" placeholder="Search by title or author">
      <div id="books"></div>`)
    + card('Borrowed books', rows([
      ['Clean Code', 'Borrowed 4 Dec', 'Return 18 Dec', 'bad']
    ])),

  'Fees & Payments': () => {
    const paid = load('paid', false);
    const history = [
      ['5 Sep', 'CH-101', 'Rs 25,000'],
      ['5 Nov', 'CH-102', 'Rs 20,000']
    ];
    if (paid) history.push([paid, 'CH-103', 'Rs 15,000']);

    const button = paid
      ? ''
      : '<br><button class="btn primary" data-act="pay">Pay Rs 15,000</button>';

    return `
      <div class="flex">
        ${card('Total fee', '<div class="big">Rs 60,000</div>')}
        ${card('Paid', `<div class="big">Rs ${paid ? '60,000' : '45,000'}</div>`)}
        ${card('Remaining', `<div class="big">Rs ${paid ? '0' : '15,000'}</div>`)}
      </div>
      ${card('Payment history', table(['Date', 'Challan', 'Amount'], history) + button)}`;
  },

  'Messages': () => `
    <div class="chat">
      <div class="list">
        <input class="field" id="chatSearch" placeholder="Search people" aria-label="Search people">
        <div id="contacts"></div>
      </div>
      <div class="talk" id="talk"></div>
    </div>`,

  'Notifications': () =>
    card('Notifications', rows([...pending(), ...notices])),

  'Settings': () => {
    const options = ['Exam reminders', 'Assignment alerts', 'Show me on leaderboard'];
    const list = options.map((label, i) => `
      <label class="row">
        ${label}
        <input type="checkbox" data-set="${i}" ${load('set' + i, true) ? 'checked' : ''}>
      </label>`).join('');

    return card('Preferences', list);
  },

  'Logout': () =>
    card('Log out?', `
      <p>You will need to sign in again.</p>
      <br>
      <button class="btn primary" data-act="logout">Log out</button>
      <button class="btn" data-go="Dashboard">Stay signed in</button>`)
};

const icons = [
  'M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z',
  'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-4 4-6 8-6s7 2 8 6',
  'M4 5a2 2 0 012-2h14v15H6a2 2 0 00-2 2z',
  'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  'M4 12l5 5L20 6',
  'M6 4h12v17H6zM9 9h6M9 13h6',
  'M4 20l4-1L19 8l-3-3L5 16z',
  'M5 20v-7M12 20V4M19 20v-11',
  'M5 4v16M10 4v16M14 5l5 15',
  'M3 6h18v13H3zM3 10h18',
  'M4 5h16v11H9l-5 4z',
  'M6 17V11a6 6 0 0112 0v6l2 1H4zM10 21h4',
  'M4 7h16M4 17h16M9 4v6M15 14v6',
  'M10 4H4v16h6M14 8l4 4-4 4M18 12H9'
];

$('#nav').innerHTML = Object.keys(pages).map((name, i) => `
  <button data-go="${name}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <path d="${icons[i]}"/>
    </svg>
    ${name}
  </button>`).join('');

function openPage(name) {
  const profile = load('profile', { name: 'Anas Khan' });

  $('#title').textContent = name;
  $('#who').textContent = profile.name + ', Class 12, Section A';
  $('#view').innerHTML = pages[name]();

  document.querySelectorAll('nav button').forEach((button) => {
    button.classList.toggle('on', button.dataset.go === name);
  });

  $('#side').classList.remove('open');

  if (name === 'Library') showBooks('');
  if (name === 'Messages') openChat(active);
}

function showBooks(query) {
  const found = books.filter((book) =>
    book.join(' ').toLowerCase().includes(query.toLowerCase())
  );

  $('#books').innerHTML =
    rows(found) || '<p>No book found. Try another title or author.</p>';
}

function showContacts(query = '') {
  const all = chats();
  const found = contacts.filter((c) =>
    (c[1] + c[2]).toLowerCase().includes(query.toLowerCase())
  );

  $('#contacts').innerHTML = found.map((c) => {
    const last = all[c[0]].at(-1);
    const badge = unread(c) ? `<span class="badge">${unread(c)}</span>` : '';

    return `
      <button class="contact ${c[0] === active ? 'active' : ''}" data-chat="${c[0]}">
        <span class="avatar">${initials(c[1])}</span>
        <div>
          <b>${c[1]}</b>
          <small>${esc(last.text)}</small>
        </div>
        <span>
          <small>${last.time}</small>
          ${badge}
        </span>
      </button>`;
  }).join('');
}

function openChat(id) {
  active = id;
  save('read', [...new Set([...load('read', []), id])]);

  const contact = contacts.find((c) => c[0] === id);
  const messages = chats()[id].map((m) => `
    <div class="bubble ${m.me ? 'me' : ''}">
      ${esc(m.text)}
      <small>${m.time}${m.me ? ' ✓ Sent' : ''}</small>
    </div>`).join('');

  $('#talk').innerHTML = `
    <header>
      <span class="avatar">${initials(contact[1])}</span>
      <div>
        <b>${contact[1]}</b>
        <small>${contact[2]}</small>
      </div>
    </header>
    <div class="msgs">${messages}</div>
    <form id="chatForm">
      <input class="field" name="text" placeholder="Write a message" autocomplete="off" required>
      <button class="btn primary">Send</button>
    </form>`;

  $('.msgs').scrollTop = $('.msgs').scrollHeight;
  showContacts($('#chatSearch').value);
}

function toast(text) {
  $('#toast').textContent = text;
  $('#toast').classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => $('#toast').classList.remove('show'), 2500);
}

function showApp(loggedIn) {
  $('#login').hidden = loggedIn;
  $('#app').hidden = !loggedIn;
  if (loggedIn) openPage('Dashboard');
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('.theme').textContent = theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  save('theme', theme);
}

document.addEventListener('click', (event) => {
  if (!event.target.closest('#side, #menu')) {
    $('#side').classList.remove('open');
  }

  const target = event.target.closest('[data-go], [data-chat], [data-act], .theme, #menu');
  if (!target) return;

  if (target.dataset.go) return openPage(target.dataset.go);
  if (target.dataset.chat) return openChat(target.dataset.chat);
  if (target.id === 'menu') return $('#side').classList.toggle('open');

  if (target.matches('.theme')) {
    const dark = document.documentElement.dataset.theme === 'dark';
    return setTheme(dark ? 'light' : 'dark');
  }

  if (target.dataset.act === 'print') window.print();

  if (target.dataset.act === 'pay') {
    save('paid', today());
    openPage('Fees & Payments');
    toast('Payment recorded');
  }

  if (target.dataset.act === 'logout') {
    sessionStorage.removeItem('auth');
    $('#loginForm').reset();
    showApp(false);
  }
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));

  if (form.id === 'loginForm') {
    const ok = USER.names.includes(data.user.trim().toLowerCase())
      && data.pass === USER.pass;

    $('#error').textContent = ok ? '' : 'Wrong username/email or password.';

    if (ok) {
      sessionStorage.setItem('auth', '1');
      showApp(true);
    }
  } else if (form.id === 'profile') {
    save('profile', data);
    openPage('My Profile');
    toast('Profile saved');
  } else if (form.id === 'leave') {
    save('leaves', [data, ...load('leaves', [])]);
    openPage('Attendance');
    toast('Leave request sent');
  } else if (form.matches('.assign')) {
    const entry = { name: form.dataset.name, file: data.file.name, date: today() };
    save('done', [...load('done', []), entry]);
    openPage('Assignments');
    toast('Assignment sent');
  } else if (form.id === 'chatForm' && data.text.trim()) {
    const all = chats();
    all[active].push({ text: data.text.trim(), time: clock(), me: true });
    save('chats', all);
    openChat(active);
    $('#chatForm input').focus();
  }
});

document.addEventListener('input', (event) => {
  const input = event.target;

  if (input.id === 'bookSearch') showBooks(input.value);
  if (input.id === 'chatSearch') showContacts(input.value);
  if (input.dataset.set) save('set' + input.dataset.set, input.checked);
});

setTheme(load('theme', 'light'));
showApp(sessionStorage.getItem('auth') === '1');