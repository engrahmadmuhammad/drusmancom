/* ============================================================
   Dr. Usman Muhammad Bello — Hospital/Business Admin Panel
   File : assets/js/data.js
   Desc : Central data layer — localStorage-backed demo data
          (videos, packages, users, reports, auth, notifications).
          Swap these functions with fetch() calls to a real API
          when a backend is available.
   ============================================================ */

'use strict';

const AppDB = (() => {
  /* ---------- Keys ---------- */
  const KEYS = {
    session:    'drb_admin_session',
    theme:      'drb_admin_theme',
    videos:     'drb_admin_videos',
    packages:   'drb_admin_packages',
    users:      'drb_admin_users',
    reports:    'drb_admin_reports',
    settings:   'drb_admin_settings',
    notified:   'drb_admin_notified',
  };

  /* ---------- Credentials (demo) ---------- */
  const ADMIN_USER = 'admin';
  const ADMIN_PASS = 'admin123';
  const ADMIN_NAME = 'Dr. Usman M. Bello';
  const ADMIN_ROLE = 'Super Admin';

  /* ---------- Safe storage helpers ---------- */
  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const val = JSON.parse(raw);
      return val === null || val === undefined ? fallback : val;
    } catch (e) {
      console.warn('AppDB read failed for', key, e);
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('AppDB write failed for', key, e);
      return false;
    }
  }

  /* ---------- Seeded demo data ---------- */
  function seedVideos() {
    return [
      { id: 1, title: 'Laparoscopic Cholecystectomy', category: 'Surgery', status: 'Published', views: 12450, duration: '12:40', thumbnail: 'https://img.youtube.com/vi/MLms3yBRsgc/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=MLms3yBRsgc', date: '2025-01-14', featured: true },
      { id: 2, title: 'Laparoscopic Appendectomy', category: 'Surgery', status: 'Published', views: 9870, duration: '10:22', thumbnail: 'https://img.youtube.com/vi/VB4y9Da6bLY/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=VB4y9Da6bLY', date: '2025-02-02', featured: true },
      { id: 3, title: 'Diagnostic Laparoscopy', category: 'Diagnostics', status: 'Draft', views: 0, duration: '08:15', thumbnail: 'https://img.youtube.com/vi/35HiyJpH11U/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=35HiyJpH11U', date: '2025-02-18', featured: false },
      { id: 4, title: 'Laparoscopic Hernia Repair', category: 'Surgery', status: 'Published', views: 7650, duration: '14:05', thumbnail: 'https://img.youtube.com/vi/eJ3KEZ0mz1k/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=eJ3KEZ0mz1k', date: '2025-03-05', featured: true },
      { id: 5, title: 'Laparoscopic Sleeve Gastrectomy', category: 'Bariatric', status: 'Published', views: 15200, duration: '18:30', thumbnail: 'https://img.youtube.com/vi/35HiyJpH11U/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=35HiyJpH11U', date: '2025-03-21', featured: true },
      { id: 6, title: 'Laparoscopic Nissen Fundoplication', category: 'Surgery', status: 'Draft', views: 0, duration: '16:48', thumbnail: 'https://img.youtube.com/vi/YrYhhtW4tjk/mqdefault.jpg', youtubeUrl: 'https://www.youtube.com/watch?v=YrYhhtW4tjk', date: '2025-04-02', featured: false },
    ];
  }

  function seedPackages() {
    return [
      {
        id: 1,
        name: 'Basic Consultation',
        price: 25000,
        currency: '₦',
        duration: 'Per Visit',
        featured: false,
        features: ['History & physical examination', 'Review of test results', 'Pre-operative discussion', 'Follow-up advice'],
      },
      {
        id: 2,
        name: 'Surgical Package',
        price: 350000,
        currency: '₦',
        duration: 'Per Surgery',
        featured: true,
        features: ['Full surgical assessment', 'Laparoscopic procedure', 'In-patient care (3 days)', 'Surgeon follow-up (2 visits)'],
      },
      {
        id: 3,
        name: 'Telemedicine Plan',
        price: 15000,
        currency: '₦',
        duration: 'Monthly',
        featured: false,
        features: ['Video consultation (30 min)', 'Prescription & referral notes', 'WhatsApp support', 'Priority booking'],
      },
    ];
  }

  function seedUsers() {
    return [
      { id: 1, name: 'Aisha Ibrahim', email: 'aisha@example.com', phone: '+234 801 234 5678', role: 'Admin', status: 'Active', joined: '2024-11-02' },
      { id: 2, name: 'Mohammed Sani', email: 'msani@example.com', phone: '+234 802 345 6789', role: 'Editor', status: 'Active', joined: '2024-12-15' },
      { id: 3, name: 'Fatima Bello', email: 'fatima@example.com', phone: '+234 803 456 7890', role: 'Staff', status: 'Active', joined: '2025-01-08' },
      { id: 4, name: 'Ibrahim Musa', email: 'ibrahim@example.com', phone: '+234 804 567 8901', role: 'Staff', status: 'Suspended', joined: '2025-01-22' },
      { id: 5, name: 'Zainab Abdullahi', email: 'zainab@example.com', phone: '+234 805 678 9012', role: 'Editor', status: 'Active', joined: '2025-02-11' },
      { id: 6, name: 'Yusuf Lawal', email: 'yusuf@example.com', phone: '+234 806 789 0123', role: 'Staff', status: 'Inactive', joined: '2025-03-03' },
      { id: 7, name: 'Hauwa Adamu', email: 'hauwa@example.com', phone: '+234 807 890 1234', role: 'Editor', status: 'Active', joined: '2025-03-19' },
      { id: 8, name: 'Sadiq Abubakar', email: 'sadiq@example.com', phone: '+234 808 901 2345', role: 'Staff', status: 'Active', joined: '2025-04-01' },
    ];
  }

  function seedReports() {
    return {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      usersGrowth: [20, 35, 42, 55, 70, 88, 95, 120, 140, 165, 190, 210],
      revenue: [120, 180, 150, 240, 320, 280, 410, 380, 460, 520, 610, 720],
      videosUploaded: [4, 6, 5, 8, 10, 7, 9, 12, 11, 14, 16, 18],
      activities: [30, 45, 38, 55, 62, 48, 70, 66, 82, 90, 85, 105],
    };
  }

  function seedSettings() {
    return {
      siteName: 'Dr. Usman Muhammad Bello',
      siteEmail: 'afrimedics@gmail.com',
      sitePhone: '+234 803 689 3332',
      address: 'No 2 Dabino Avenue, Hotoro GRA, Kano',
      currency: '₦ (Naira)',
      language: 'English',
      timezone: 'Africa/Lagos',
      maintenance: false,
    };
  }

  /* ---------- Auth ---------- */
  function login(username, password) {
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      write(KEYS.session, { authed: true, name: ADMIN_NAME, role: ADMIN_ROLE, at: Date.now() });
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password.' };
  }

  function logout() {
    localStorage.removeItem(KEYS.session);
  }

  function isAuthed() {
    const s = read(KEYS.session, null);
    return Boolean(s && s.authed);
  }

  function getSession() {
    return read(KEYS.session, { name: ADMIN_NAME, role: ADMIN_ROLE });
  }

  /* ---------- Videos ---------- */
  const Videos = {
    all() {
      let list = read(KEYS.videos, null);
      if (!list || !list.length) {
        list = seedVideos();
        write(KEYS.videos, list);
      }
      return list;
    },
    save(list) { write(KEYS.videos, list); },
    add(video) {
      const list = this.all();
      video.id = list.reduce((m, v) => Math.max(m, v.id || 0), 0) + 1;
      video.views = video.views || 0;
      video.date = video.date || new Date().toISOString().slice(0, 10);
      list.unshift(video);
      this.save(list);
      return video;
    },
    update(id, patch) {
      const list = this.all();
      const idx = list.findIndex(v => String(v.id) === String(id));
      if (idx !== -1) { list[idx] = { ...list[idx], ...patch }; this.save(list); }
      return list;
    },
    remove(id) {
      this.save(this.all().filter(v => String(v.id) !== String(id)));
    },
    stats() {
      const list = this.all();
      const published = list.filter(v => v.status === 'Published').length;
      const totalViews = list.reduce((s, v) => s + (v.views || 0), 0);
      return {
        total: list.length,
        published,
        drafts: list.length - published,
        totalViews,
        pct: list.length ? Math.round((published / list.length) * 100) : 0,
      };
    },
  };

  /* ---------- Packages ---------- */
  const Packages = {
    all() {
      let list = read(KEYS.packages, null);
      if (!list || !list.length) { list = seedPackages(); write(KEYS.packages, list); }
      return list;
    },
    save(list) { write(KEYS.packages, list); },
    add(pkg) {
      const list = this.all();
      pkg.id = list.reduce((m, p) => Math.max(m, p.id || 0), 0) + 1;
      list.push(pkg);
      this.save(list);
      return pkg;
    },
    update(id, patch) {
      const list = this.all();
      const idx = list.findIndex(p => String(p.id) === String(id));
      if (idx !== -1) { list[idx] = { ...list[idx], ...patch }; this.save(list); }
      return list;
    },
    remove(id) { this.save(this.all().filter(p => String(p.id) !== String(id))); },
    stats() {
      const list = this.all();
      const featured = list.filter(p => p.featured).length;
      return { total: list.length, featured, pct: list.length ? Math.round((featured / list.length) * 100) : 0 };
    },
  };

  /* ---------- Users ---------- */
  const Users = {
    all() {
      let list = read(KEYS.users, null);
      if (!list || !list.length) { list = seedUsers(); write(KEYS.users, list); }
      return list;
    },
    save(list) { write(KEYS.users, list); },
    stats() {
      const list = this.all();
      const active = list.filter(u => u.status === 'Active').length;
      return { total: list.length, active, pct: list.length ? Math.round((active / list.length) * 100) : 0 };
    },
  };

  /* ---------- Reports ---------- */
  const Reports = {
    data() {
      let r = read(KEYS.reports, null);
      if (!r) { r = seedReports(); write(KEYS.reports, r); }
      return r;
    },
    stats() {
      const d = this.data();
      const totalRevenue = d.revenue.reduce((a, b) => a + b, 0);
      const totalVideos = d.videosUploaded.reduce((a, b) => a + b, 0);
      const totalUsers = d.usersGrowth[d.usersGrowth.length - 1] || 0;
      const totalActivities = d.activities.reduce((a, b) => a + b, 0);
      return { totalRevenue, totalVideos, totalUsers, totalActivities };
    },
  };

  /* ---------- Settings ---------- */
  const Settings = {
    get() { return read(KEYS.settings, seedSettings()); },
    save(patch) {
      const current = this.get();
      const next = { ...current, ...patch };
      write(KEYS.settings, next);
      return next;
    },
  };

  /* ---------- Theme ---------- */
  const Theme = {
    get() {
      return read(KEYS.theme, 'light');
    },
    set(theme) { write(KEYS.theme, theme); },
  };

  /* ---------- Notifications (demo) ---------- */
  function getNotifications() {
    return [
      { icon: 'bi-film', cls: 'ic-blue', title: 'New video published', text: '"Sleeve Gastrectomy" is now live.', time: '2 min ago' },
      { icon: 'bi-person-plus', cls: 'ic-green', title: 'New user registered', text: 'Hauwa Adamu joined as Editor.', time: '1 hour ago' },
      { icon: 'bi-box-seam', cls: 'ic-orange', title: 'Package updated', text: 'Surgical Package price updated.', time: '5 hours ago' },
      { icon: 'bi-graph-up', cls: 'ic-violet', title: 'Monthly report ready', text: 'April analytics are available.', time: 'Yesterday' },
    ];
  }

  return {
    KEYS, ADMIN_NAME, ADMIN_ROLE,
    login, logout, isAuthed, getSession,
    Videos, Packages, Users, Reports, Settings, Theme,
    getNotifications,
  };
})();

