import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import bcrypt from 'bcryptjs';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Headers Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
  contentSecurityPolicy: false,
}));
app.use(cors());
app.use(express.json());

// XSS Sanitizer helper
const sanitize = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
};

// Admin Password Hash (bcrypt with 10 rounds)
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH || bcrypt.hashSync('Admin.', 10);

// Ensure directories exist
const dataDir = path.join(__dirname, 'data');
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const eventsFilePath = path.join(dataDir, 'events.json');
const messagesFilePath = path.join(dataDir, 'messages.json');
const teamsFilePath = path.join(dataDir, 'teams.json');
const bibleGroupsFilePath = path.join(dataDir, 'bible_groups.json');
const membersFilePath = path.join(dataDir, 'members.json');
const newsFilePath = path.join(dataDir, 'news.json');
const attendanceSessionsFilePath = path.join(dataDir, 'attendance_sessions.json');
const attendanceRecordsFilePath = path.join(dataDir, 'attendance_records.json');
const leadershipFilePath = path.join(dataDir, 'leadership.json');
const donationsFilePath = path.join(dataDir, 'donations.json');
const assembliesFilePath = path.join(dataDir, 'assemblies.json');
const galleryFilePath = path.join(dataDir, 'gallery.json');

// --- SANITIZE MEMBER (Never expose password hash) ---
const sanitizeMember = (member) => {
  if (!member) return null;
  const { passwordHash, ...safe } = member;
  return safe;
};

// --- MEMBERS HELPERS ---
const INITIAL_MEMBERS = [
  {
    _id: 'mem-1',
    name: 'Faith Mwende',
    email: 'faithmwende@gmail.com',
    phone: '+254 722 123 456',
    department: 'Praise and Worship',
    residence: 'Ngungo',
    assembly: 'Ngungo Assembly',
    role: 'Member',
    status: 'Active',
    passwordHash: bcrypt.hashSync('Member@2026', 10),
    joinedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'mem-2',
    name: 'Brian Mugendi',
    email: 'brianmugendi@gmail.com',
    phone: '+254 733 987 654',
    department: 'Youth Department',
    residence: 'Mbeere',
    assembly: 'Ngungo Assembly',
    role: 'Member',
    status: 'Active',
    passwordHash: bcrypt.hashSync('Member@2026', 10),
    joinedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'mem-3',
    name: 'Mercy Kathambi',
    email: 'mercykathambi@gmail.com',
    phone: '+254 715 554 321',
    department: 'Women Department',
    residence: 'Ngungo',
    assembly: 'Ngungo Assembly',
    role: 'Member',
    status: 'Active',
    passwordHash: bcrypt.hashSync('Member@2026', 10),
    joinedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    _id: 'mem-4',
    name: 'Dennis Munene',
    email: 'dennismunene@gmail.com',
    phone: '+254 701 443 219',
    department: 'Instrumentalist',
    residence: 'Kiamachang\'a',
    assembly: 'Ngungo Assembly',
    role: 'Member',
    status: 'Active',
    passwordHash: bcrypt.hashSync('Member@2026', 10),
    joinedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  }
];

const getMembers = () => {
  if (!fs.existsSync(membersFilePath)) {
    fs.writeFileSync(membersFilePath, JSON.stringify(INITIAL_MEMBERS, null, 2));
    return INITIAL_MEMBERS;
  }
  try {
    const raw = fs.readFileSync(membersFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(membersFilePath, JSON.stringify(INITIAL_MEMBERS, null, 2));
      return INITIAL_MEMBERS;
    }
    return parsed;
  } catch (err) {
    console.error('Error reading members:', err);
    return INITIAL_MEMBERS;
  }
};

const saveMembers = (members) => {
  fs.writeFileSync(membersFilePath, JSON.stringify(members, null, 2));
};

// --- NEWS HELPERS ---
const INITIAL_NEWS = [];

const getNews = () => {
  if (!fs.existsSync(newsFilePath)) {
    fs.writeFileSync(newsFilePath, JSON.stringify([], null, 2));
    return [];
  }
  try {
    const raw = fs.readFileSync(newsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Error reading news:', err);
    return [];
  }
};

const saveNews = (news) => {
  fs.writeFileSync(newsFilePath, JSON.stringify(news, null, 2));
};

// --- EVENTS HELPERS ---
const INITIAL_EVENTS = [
  {
    _id: 'event-1',
    title: 'Sunday Main Celebration Service & Word',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'PAG Ngungo Assembly Sanctuary (10:30 AM - 1:30 PM)',
    description: 'Weekly Sunday Main Service featuring vibrant praise and worship, anointed choral ministry, and life-changing sermon from Bishop Rev. Clement Simba and guest preachers.',
    posterUrl: '',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'event-2',
    title: 'Sunday School & English Service',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'PAG Ngungo Assembly Sanctuary (8:00 AM - 10:00 AM)',
    description: 'Early morning English Service alongside dedicated Sunday School Bible lessons, memory verses, and creative learning for children of all ages.',
    posterUrl: '',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'event-3',
    title: 'Friday Revival & Deliverance Fellowship',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'PAG Ngungo Assembly Sanctuary (7:00 PM - 9:00 PM)',
    description: 'An evening of fervent prayer, intercession for families and district assemblies, testimony, and spiritual renewal.',
    posterUrl: '',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'event-4',
    title: 'Saturday Youth Fellowship & Talent Showcase',
    date: new Date(Date.now() + 8 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'PAG Ngungo Assembly Youth Hall (4:00 PM - 6:00 PM)',
    description: 'Dynamic youth-led praise, instrumental sessions, open discussions, and mentorship for young people across the community.',
    posterUrl: '',
    createdAt: new Date().toISOString()
  },
  {
    _id: 'event-5',
    title: 'Mbeere District Annual Assemblies Convocation',
    date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    location: 'Pentecostal Assemblies of God - Ngungo Assembly (HQ Grounds)',
    description: 'Grand district rally uniting all 8 Mbeere assemblies and Kyuso circuit for praise, celebration, ordination, and strategic mission advancements.',
    posterUrl: '',
    createdAt: new Date().toISOString()
  }
];

const getEvents = () => {
  if (!fs.existsSync(eventsFilePath)) {
    fs.writeFileSync(eventsFilePath, JSON.stringify(INITIAL_EVENTS, null, 2));
    return INITIAL_EVENTS;
  }
  try {
    const raw = fs.readFileSync(eventsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(eventsFilePath, JSON.stringify(INITIAL_EVENTS, null, 2));
      return INITIAL_EVENTS;
    }
    return parsed;
  } catch (err) {
    console.error('Error reading events:', err);
    return INITIAL_EVENTS;
  }
};

const saveEvents = (events) => {
  fs.writeFileSync(eventsFilePath, JSON.stringify(events, null, 2));
};

// --- MESSAGES HELPERS ---
const getMessages = () => {
  if (!fs.existsSync(messagesFilePath)) {
    const initial = [
      {
        _id: 'msg-sample-1',
        name: 'Pastor Peter Mwangi',
        email: 'petermwangi@example.com',
        subject: 'Partnership in upcoming Machakos Mission',
        message: 'Calvary greetings! We would love to collaborate with KEMT in hosting the youth mission and distributing Bibles to local secondary schools.',
        isRead: false,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    fs.writeFileSync(messagesFilePath, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    const raw = fs.readFileSync(messagesFilePath, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Error reading messages:', err);
    return [];
  }
};

const saveMessages = (messages) => {
  fs.writeFileSync(messagesFilePath, JSON.stringify(messages, null, 2));
};

app.use('/uploads', express.static(uploadsDir));

// Multer Storage Configuration for event posters
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'poster-' + uniqueSuffix + ext);
  }
});
const upload = multer({ storage });

const newsImageFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    const error = new multer.MulterError('LIMIT_UNEXPECTED_FILE', file.fieldname);
    error.message = 'Only image files are allowed.';
    cb(error);
  }
};

const newsUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `news-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    }
  }),
  fileFilter: newsImageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

// Email Transporter for Contact Messages
const createTransporter = () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }
  return null;
};

// --- AUTH ROUTES ---
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanPassword = (password || '').trim();

  if (!cleanEmail || !cleanPassword) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  // 1. Check Admin Credentials
  const isAdminEmail = cleanEmail === 'admin@pagngungo.co.ke';

  const matchesAdminPassword = bcrypt.compareSync(cleanPassword, ADMIN_PASSWORD_HASH);

  if (isAdminEmail && matchesAdminPassword) {
    return res.json({
      success: true,
      token: 'pag_token_' + Date.now(),
      user: {
        name: 'PAG Ngungo Administrator',
        email: cleanEmail,
        role: 'Super Admin',
        isAdmin: true,
        profileImageUrl: ''
      }
    });
  }

  // 2. Check Registered Member Accounts
  const members = getMembers();
  const memberIndex = members.findIndex(m => (m.email || '').toLowerCase() === cleanEmail);
  const member = memberIndex !== -1 ? members[memberIndex] : null;

  if (member && member.passwordHash && bcrypt.compareSync(cleanPassword, member.passwordHash)) {
    if (member.status === 'Inactive') {
      return res.status(403).json({
        success: false,
        message: 'Your member account is currently inactive. Please contact the administrator.'
      });
    }

    const now = new Date().toISOString();
    members[memberIndex] = {
      ...member,
      lastLoginAt: now
    };
    saveMembers(members);

    return res.json({
      success: true,
      token: 'kemt_member_token_' + Date.now(),
      user: {
        ...sanitizeMember(members[memberIndex]),
        isAdmin: false
      }
    });
  }

  return res.status(401).json({
    success: false,
    message: 'Invalid credentials. Please verify your email and password.'
  });
});

// Member Self-Registration (Sign Up)
const handleMemberSignup = (req, res) => {
  const { name, email, phone, department, residence, password, googleId, authProvider } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Full name, email address, and password are required.'
    });
  }

  const cleanEmail = email.trim().toLowerCase();
  const members = getMembers();

  if (members.some(m => (m.email || '').toLowerCase() === cleanEmail)) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email address already exists. Please log in.'
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.'
    });
  }

  const now = new Date().toISOString();
  const newMember = {
    _id: 'mem-' + Date.now(),
    name: sanitize(name.trim()),
    email: cleanEmail,
    phone: phone ? sanitize(phone.trim()) : '',
    department: department ? sanitize(department.trim()) : 'General Ministry',
    residence: residence ? sanitize(residence.trim()) : '',
    role: 'Member',
    status: 'Active',
    authProvider: authProvider === 'google' || googleId ? 'google' : 'email',
    googleId: googleId || null,
    passwordHash: bcrypt.hashSync(password, 10),
    joinedAt: now,
    lastLoginAt: now
  };

  members.unshift(newMember);
  saveMembers(members);

  return res.status(201).json({
    success: true,
    message: 'Account created successfully! Welcome to Pentecostal Assemblies of God - Ngungo Assembly.',
    token: 'kemt_member_token_' + Date.now(),
    user: {
      ...sanitizeMember(newMember),
      isAdmin: false
    }
  });
};

app.post('/api/auth/register', handleMemberSignup);
app.post('/api/members/signup', handleMemberSignup);

// POST /api/auth/google - Google Sign-In (verifies OAuth token if provided & records member + login time)
app.post('/api/auth/google', async (req, res) => {
  let { accessToken, name, email, phone, department, residence, googleId, picture } = req.body;

  if (accessToken) {
    try {
      const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (profileRes.ok) {
        const profile = await profileRes.json();
        email = profile.email || email;
        name = profile.name || name;
        googleId = profile.sub || googleId;
        picture = profile.picture || picture;
      }
    } catch (err) {
      console.error('Google userinfo lookup error:', err.message);
    }
  }

  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanName = (name || '').trim();

  if (!cleanEmail || !cleanName) {
    return res.status(400).json({
      success: false,
      message: 'Your full name and Google email address are required to continue.'
    });
  }

  const members = getMembers();
  const existingIdx = members.findIndex(m => (m.email || '').toLowerCase() === cleanEmail);
  const now = new Date().toISOString();

  if (existingIdx !== -1) {
    const existing = members[existingIdx];
    if (existing.status === 'Inactive') {
      return res.status(403).json({
        success: false,
        message: 'Your member account is currently inactive. Please contact the administrator.'
      });
    }

    members[existingIdx] = {
      ...existing,
      name: sanitize(cleanName) || existing.name,
      phone: phone ? sanitize(phone.trim()) : existing.phone,
      department: department ? sanitize(department.trim()) : existing.department,
      residence: residence ? sanitize(residence.trim()) : existing.residence,
      authProvider: 'google',
      googleId: googleId || existing.googleId || null,
      profileImageUrl: picture || existing.profileImageUrl || '',
      lastLoginAt: now
    };
    saveMembers(members);

    return res.json({
      success: true,
      token: 'pag_google_token_' + Date.now(),
      user: {
        ...sanitizeMember(members[existingIdx]),
        isAdmin: false
      }
    });
  }

  const newMember = {
    _id: 'mem-g-' + Date.now(),
    name: sanitize(cleanName),
    email: cleanEmail,
    phone: phone ? sanitize(phone.trim()) : '',
    department: department ? sanitize(department.trim()) : 'General Congregation',
    residence: residence ? sanitize(residence.trim()) : '',
    role: 'Member',
    status: 'Active',
    authProvider: 'google',
    googleId: googleId || null,
    profileImageUrl: picture || '',
    passwordHash: bcrypt.hashSync('GoogleOAuth_' + Date.now() + '_' + Math.random(), 10),
    joinedAt: now,
    lastLoginAt: now
  };

  members.unshift(newMember);
  saveMembers(members);

  return res.status(201).json({
    success: true,
    token: 'pag_google_token_' + Date.now(),
    user: {
      ...sanitizeMember(newMember),
      isAdmin: false
    }
  });
});

// --- PROFILE ROUTE ---
app.get('/api/profile', (req, res) => {
  res.json({
    name: 'PAG Ngungo Administrator',
    email: 'admin@pagngungo.co.ke',
    role: 'Super Admin',
    profileImageUrl: ''
  });
});

// --- ADMIN STATS ROUTE ---
app.get('/api/admin/stats', (req, res) => {
  const messages = getMessages();
  const members = getMembers();
  const news = getNews();
  const leaders = getLeadership();
  const unreadMessages = messages.filter(m => !m.isRead).length;
  const activeMembers = members.filter(m => m.status === 'Active').length;
  const now = Date.now();
  const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
  const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;
  const newMembers7d = members.filter(m => {
    const dt = new Date(m.joinedAt || m.createdAt || 0).getTime();
    return Number.isFinite(dt) && dt >= sevenDaysAgo;
  }).length;
  const newMembers30d = members.filter(m => {
    const dt = new Date(m.joinedAt || m.createdAt || 0).getTime();
    return Number.isFinite(dt) && dt >= thirtyDaysAgo;
  }).length;

  res.json({
    totalMessages: messages.length,
    unreadMessages,
    totalMembers: members.length,
    activeMembers,
    newMembers7d,
    newMembers30d,
    totalNews: news.length,
    totalLeaders: leaders.length
  });
});

// --- CONTACT FORM ROUTE (Saves to DB and forwards to Team Email) ---
app.post('/api/contact', async (req, res) => {
  const {
    name,
    email,
    subject,
    message,
    category = 'General Inquiry',
    phone = '',
    residence = '',
    skills = '',
    institution = '',
    isUrgent = false
  } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, and message are required.'
    });
  }

  // 1. Save message persistently for the Admin Dashboard
  const messages = getMessages();
  const newMessage = {
    _id: 'msg-' + Date.now(),
    name: name.trim(),
    email: email.trim(),
    phone: phone ? phone.trim() : '',
    category: category.trim(),
    subject: (subject || category || 'General Inquiry').trim(),
    message: message.trim(),
    residence: residence ? residence.trim() : '',
    skills: skills ? skills.trim() : '',
    institution: institution ? institution.trim() : '',
    isUrgent: Boolean(isUrgent),
    allocation: null, // For Discipleship / Bible Study allocation
    isRead: false,
    createdAt: new Date().toISOString()
  };
  messages.unshift(newMessage);
  saveMessages(messages);

  const destinationEmail = process.env.CONTACT_EMAIL || 'info@pagngungo.co.ke';
  console.log(`[Contact Form - ${newMessage.category}] Received message from "${name}" <${email}>: "${newMessage.subject}"`);

  // 2. Dispatch email to team
  try {
    const transporter = createTransporter();

    if (transporter) {
      await transporter.sendMail({
        from: `"${name}" <${process.env.SMTP_FROM || process.env.SMTP_USER || email}>`,
        replyTo: email,
        to: destinationEmail,
        subject: `[PAG Ngungo ${newMessage.category}] ${newMessage.subject}`,
        text: `You have received a new ${newMessage.category} from the PAG Ngungo Assembly Website:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nCategory: ${newMessage.category}\nResidence: ${residence || 'N/A'}\nSubject: ${newMessage.subject}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
            <div style="background-color: #E87D1E; color: white; padding: 14px 18px; border-radius: 6px 6px 0 0;">
              <h2 style="margin: 0; font-size: 1.25rem;">Pentecostal Assemblies of God - Ngungo Assembly</h2>
              <p style="margin: 4px 0 0; font-size: 0.9rem;">Department / Ministry: <strong>${newMessage.category}</strong></p>
            </div>
            <div style="padding: 18px 0;">
              <p><strong>From:</strong> ${name} &lt;<a href="mailto:${email}">${email}</a>&gt;</p>
              ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
              ${residence ? `<p><strong>Residence/Area:</strong> ${residence}</p>` : ''}
              ${skills ? `<p><strong>Skills/Role:</strong> ${skills}</p>` : ''}
              ${institution ? `<p><strong>School/Institution:</strong> ${institution}</p>` : ''}
              <p><strong>Subject:</strong> ${newMessage.subject}</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;" />
              <p><strong>Details:</strong></p>
              <div style="background: #f9f9f9; padding: 14px; border-left: 4px solid #E87D1E; border-radius: 4px; white-space: pre-wrap;">${message}</div>
            </div>
            <p style="font-size: 0.8rem; color: #777; border-top: 1px solid #eee; padding-top: 10px;">
              Automatically dispatched from the PAG Ngungo Assembly Web Platform.
            </p>
          </div>
        `
      });
      console.log(`[Contact Form] Email successfully forwarded to ${destinationEmail}`);
    } else {
      console.log(`[Contact Form] SMTP not configured. Stored in dashboard and ready for delivery to ${destinationEmail}.`);
    }

    return res.json({
      success: true,
      message: `Your ${newMessage.category.toLowerCase()} has been sent successfully to ${destinationEmail} and recorded in the ministry portal!`,
      data: newMessage
    });
  } catch (err) {
    console.error('[Contact Form Error]:', err);
    return res.json({
      success: true,
      message: 'Your submission has been received and stored in the admin portal.',
      data: newMessage
    });
  }
});

// --- MESSAGES API (For Admin Portal) ---

// GET /api/messages - List all messages
app.get('/api/messages', (req, res) => {
  const { category } = req.query;
  const messages = getMessages();
  if (category && category !== 'all') {
    const filtered = messages.filter(m => (m.category || '').toLowerCase() === category.toLowerCase());
    return res.json(filtered);
  }
  res.json(messages);
});

// PATCH /api/messages/:id/allocate - Assign Discipleship group and team leader
app.patch('/api/messages/:id/allocate', (req, res) => {
  const { id } = req.params;
  const { groupName, teamLeader } = req.body;
  const messages = getMessages();
  const index = messages.findIndex(m => m._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Message not found.' });
  }

  messages[index].allocation = {
    groupName: groupName || 'General Bible Study',
    teamLeader: teamLeader || 'Unassigned',
    allocatedAt: new Date().toISOString()
  };
  saveMessages(messages);

  res.json({ success: true, message: messages[index] });
});

// PATCH /api/messages/:id/read - Mark message as read/unread
app.patch('/api/messages/:id/read', (req, res) => {
  const { id } = req.params;
  const { isRead } = req.body;
  const messages = getMessages();
  const index = messages.findIndex(m => m._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Message not found.' });
  }

  messages[index].isRead = isRead !== undefined ? isRead : true;
  saveMessages(messages);

  res.json({ success: true, message: messages[index] });
});

// DELETE /api/messages/:id - Delete a message
app.delete('/api/messages/:id', (req, res) => {
  const { id } = req.params;
  const messages = getMessages();
  const filtered = messages.filter(m => m._id !== id);

  if (messages.length === filtered.length) {
    return res.status(404).json({ success: false, message: 'Message not found.' });
  }

  saveMessages(filtered);
  res.json({ success: true, message: 'Message deleted successfully.' });
});

// --- EVENTS CRUD ROUTES ---

// GET /api/events - List all upcoming events
app.get('/api/events', (req, res) => {
  const events = getEvents();
  res.json(events);
});

// POST /api/events - Create a new event
app.post('/api/events', upload.single('poster'), (req, res) => {
  const { title, date, location, description } = req.body;

  if (!title || !date || !location || !description) {
    return res.status(400).json({
      success: false,
      message: 'Title, date, location, and description are required.'
    });
  }

  const events = getEvents();
  const newEvent = {
    _id: 'event-' + Date.now(),
    title,
    date,
    location,
    description,
    posterUrl: req.file ? `uploads/${req.file.filename}` : '',
    createdAt: new Date().toISOString()
  };

  events.unshift(newEvent);
  saveEvents(events);

  res.status(201).json(newEvent);
});

// PUT /api/events/:id - Update an event
app.put('/api/events/:id', upload.single('poster'), (req, res) => {
  const { id } = req.params;
  const { title, date, location, description } = req.body;

  const events = getEvents();
  const index = events.findIndex(e => e._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Event not found.' });
  }

  const existing = events[index];
  const updatedEvent = {
    ...existing,
    title: title || existing.title,
    date: date || existing.date,
    location: location || existing.location,
    description: description || existing.description,
    posterUrl: req.file ? `uploads/${req.file.filename}` : existing.posterUrl,
    updatedAt: new Date().toISOString()
  };

  events[index] = updatedEvent;
  saveEvents(events);

  res.json(updatedEvent);
});

// DELETE /api/events/:id - Delete an event
app.delete('/api/events/:id', (req, res) => {
  const { id } = req.params;
  const events = getEvents();
  const filtered = events.filter(e => e._id !== id);

  if (events.length === filtered.length) {
    return res.status(404).json({ success: false, message: 'Event not found.' });
  }

  saveEvents(filtered);
  res.json({ success: true, message: 'Event deleted successfully.' });
});

// --- INITIAL MINISTRY TEAMS SEED DATA ---
const INITIAL_TEAMS = [
  {
    _id: 'team-women',
    name: 'Women Ministry Team',
    email: 'women@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Women Department',
    role: 'Women Department Coordinator',
    skills: 'Prayer, Family Welfare, Hospitality, Mentorship',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-men',
    name: 'Men Fellowship Team',
    email: 'men@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Men Department',
    role: 'Men Department Leader',
    skills: 'Spiritual Leadership, Fatherhood, Church Projects',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-youth',
    name: 'Youth Ministry Team',
    email: 'youth@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Youth Department',
    role: 'Youth Coordinator',
    skills: 'Saturday Fellowship, Youth Mentorship, Creative Arts',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-sundayschool',
    name: 'Sunday School Teachers',
    email: 'sundayschool@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Sunday School Department',
    role: 'Sunday School Superintendent',
    skills: 'Child Evangelism, Scripture Memorization, Music',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-worship',
    name: 'Praise and Worship Team',
    email: 'worship@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Praise and Worship',
    role: 'Worship Team Leader',
    skills: 'Vocal Ministry, Song Leading, Intercession',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-instrumentalists',
    name: 'Instrumentalists Band',
    email: 'instruments@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Instrumentalist',
    role: 'Music Director & Band Lead',
    skills: 'Keyboard, Drumming, Bass & Acoustic Guitars, Sound',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-choir',
    name: 'Sanctuary Choir',
    email: 'choir@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Choir',
    role: 'Choir Director',
    skills: 'Choral Harmony, Hymns, Special Presentations',
    joinedAt: new Date().toISOString()
  },
  {
    _id: 'team-ushering',
    name: 'Ushering & Protocol Team',
    email: 'ushering@pagngungo.org',
    phone: '+254 700 000 000',
    department: 'Ushering',
    role: 'Chief Usher & Protocol Lead',
    skills: 'Sanctuary Order, Guest Reception, Security & Care',
    joinedAt: new Date().toISOString()
  }
];

// --- TEAMS HELPERS ---
const getTeams = () => {
  if (!fs.existsSync(teamsFilePath)) {
    fs.writeFileSync(teamsFilePath, JSON.stringify(INITIAL_TEAMS, null, 2));
    return INITIAL_TEAMS;
  }
  try {
    const raw = fs.readFileSync(teamsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(teamsFilePath, JSON.stringify(INITIAL_TEAMS, null, 2));
      return INITIAL_TEAMS;
    }
    return parsed;
  } catch {
    return INITIAL_TEAMS;
  }
};
const saveTeams = (data) => fs.writeFileSync(teamsFilePath, JSON.stringify(data, null, 2));

// --- BIBLE GROUPS HELPERS ---
const getBibleGroups = () => {
  if (!fs.existsSync(bibleGroupsFilePath)) {
    fs.writeFileSync(bibleGroupsFilePath, JSON.stringify([], null, 2));
    return [];
  }
  try { return JSON.parse(fs.readFileSync(bibleGroupsFilePath, 'utf-8') || '[]'); } catch { return []; }
};
const saveBibleGroups = (data) => fs.writeFileSync(bibleGroupsFilePath, JSON.stringify(data, null, 2));

// ── LEADERSHIP members (act as "experienced" — spread across groups)
const LEADERSHIP_EMAILS = [
  'vincentmwendwa@kingdomenlightenment.org',
  'everylnemukami@kingdomenlightenment.org',
  'raymondewoi@kingdomenlightenment.org',
  'kennedymutuku@kingdomenlightenment.org',
];

// Smart grouping: max 5 per group, mix residences, spread leadership
function autoArrangeGroups(members) {
  const MAX = 5;
  const shuffled = [...members].sort(() => Math.random() - 0.5);
  const leaders = shuffled.filter(m => LEADERSHIP_EMAILS.includes(m.email));
  const others = shuffled.filter(m => !LEADERSHIP_EMAILS.includes(m.email));
  const total = shuffled.length;
  const numGroups = Math.max(1, Math.ceil(total / MAX));
  const groups = Array.from({ length: numGroups }, (_, i) => ({
    id: `bg-${Date.now()}-${i}`,
    name: `Study Group ${i + 1}`,
    members: [],
    createdAt: new Date().toISOString(),
  }));

  // Distribute leaders one per group first
  leaders.forEach((leader, i) => {
    groups[i % numGroups].members.push(leader);
  });

  // Fill remaining slots — rotate through groups while avoiding same residence
  let gi = 0;
  for (const member of others) {
    // Find next group that doesn't already have someone from same residence
    let attempts = 0;
    while (attempts < numGroups) {
      const g = groups[gi % numGroups];
      const sameRes = member.residence && g.members.some(m => m.residence === member.residence);
      const full = g.members.length >= MAX;
      if (!full && !sameRes) {
        g.members.push(member);
        gi++;
        break;
      }
      gi++;
      attempts++;
    }
    // Fallback: put anywhere there's space
    if (attempts >= numGroups) {
      const g = groups.find(g => g.members.length < MAX) || groups[0];
      g.members.push(member);
    }
  }

  return groups.filter(g => g.members.length > 0);
}

// DELETE /api/messages - Delete ALL messages
app.delete('/api/messages', (req, res) => {
  saveMessages([]);
  res.json({ success: true, message: 'All messages deleted.' });
});

// ── MINISTRY TEAMS ROUTES ──────────────────────────────────────────────────

// GET /api/teams - List all team members
app.get('/api/teams', (req, res) => {
  const { department } = req.query;
  const teams = getTeams();
  if (department && department !== 'all') {
    return res.json(teams.filter(m => (m.department || '').toLowerCase() === department.toLowerCase()));
  }
  res.json(teams);
});

// POST /api/teams - Add a member to a ministry team
app.post('/api/teams', (req, res) => {
  const { name, email, phone, skills, department = 'Praise and Worship', role = 'Volunteer Member', messageId } = req.body;
  if (!name || !email) return res.status(400).json({ success: false, message: 'Name and email required.' });

  const teams = getTeams();
  if (teams.find(m => m.email === email && m.department === department)) {
    return res.status(409).json({ success: false, message: `This person is already in the ${department} team.` });
  }

  const member = {
    _id: 'team-' + Date.now(),
    name: sanitize(name),
    email: sanitize(email),
    phone: phone ? sanitize(phone) : '',
    skills: skills ? sanitize(skills) : '',
    department: sanitize(department),
    role: sanitize(role),
    messageId: messageId || null,
    joinedAt: new Date().toISOString(),
  };
  teams.push(member);
  saveTeams(teams);
  res.status(201).json({ success: true, member });
});

// DELETE /api/teams/:id - Remove a team member
app.delete('/api/teams/:id', (req, res) => {
  const teams = getTeams().filter(m => m._id !== req.params.id);
  saveTeams(teams);
  res.json({ success: true });
});

// ── BIBLE STUDY GROUPS ROUTES ─────────────────────────────────────────────

// GET /api/bible-groups - List all saved groups
app.get('/api/bible-groups', (req, res) => res.json(getBibleGroups()));

// POST /api/bible-groups/arrange - Auto-arrange Bible Study submissions into groups
app.post('/api/bible-groups/arrange', (req, res) => {
  // Gather all Bible Study category messages as candidate members
  const messages = getMessages();
  const candidates = messages
    .filter(m => m.category === 'Bible Study')
    .map(m => ({
      _id: m._id,
      name: m.name,
      email: m.email,
      phone: m.phone || '',
      residence: m.residence || '',
    }));

  if (candidates.length === 0) {
    return res.status(400).json({ success: false, message: 'No Bible Study submissions found to arrange.' });
  }

  const groups = autoArrangeGroups(candidates);
  saveBibleGroups(groups);
  res.json({ success: true, groups });
});

// POST /api/bible-groups - Save manually edited groups
app.post('/api/bible-groups', (req, res) => {
  const { groups } = req.body;
  if (!Array.isArray(groups)) return res.status(400).json({ success: false, message: 'groups must be an array.' });
  saveBibleGroups(groups);
  res.json({ success: true, groups });
});

// DELETE /api/bible-groups/:id - Delete a specific group
app.delete('/api/bible-groups/:id', (req, res) => {
  const groups = getBibleGroups().filter(g => g.id !== req.params.id);
  saveBibleGroups(groups);
  res.json({ success: true });
});

// ── MEMBERS MANAGEMENT ROUTES ────────────────────────────────────────────────

// GET /api/members - List members with search and filtering (NEVER returns password hashes)
app.get('/api/members', (req, res) => {
  const { search, status, department } = req.query;
  let members = getMembers();

  if (status && status !== 'all') {
    members = members.filter(m => (m.status || '').toLowerCase() === status.toLowerCase());
  }

  if (department && department !== 'all') {
    members = members.filter(m => (m.department || '').toLowerCase() === department.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    members = members.filter(m =>
      (m.name || '').toLowerCase().includes(q) ||
      (m.email || '').toLowerCase().includes(q) ||
      (m.phone || '').toLowerCase().includes(q) ||
      (m.residence || '').toLowerCase().includes(q) ||
      (m.department || '').toLowerCase().includes(q)
    );
  }

  // Sanitize all members so passwordHash is NEVER exposed to admin or user
  const sanitized = members.map(sanitizeMember);
  res.json(sanitized);
});

// GET /api/members/:id - Single member
app.get('/api/members/:id', (req, res) => {
  const members = getMembers();
  const member = members.find(m => m._id === req.params.id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Member not found.' });
  }
  res.json(sanitizeMember(member));
});

// POST /api/members - Admin onboards a new member
app.post('/api/members', (req, res) => {
  const { name, email, phone, department, residence, status = 'Active', role = 'Member', password } = req.body;

  if (!name || !email) {
    return res.status(400).json({ success: false, message: 'Name and email are required to onboard a member.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const members = getMembers();

  if (members.some(m => (m.email || '').toLowerCase() === cleanEmail)) {
    return res.status(409).json({ success: false, message: 'A member with this email address already exists.' });
  }

  const defaultPassword = password && password.trim() ? password.trim() : 'KEMTmember2026';

  const newMember = {
    _id: 'mem-' + Date.now(),
    name: sanitize(name.trim()),
    email: cleanEmail,
    phone: phone ? sanitize(phone.trim()) : '',
    department: department ? sanitize(department.trim()) : 'General Ministry',
    residence: residence ? sanitize(residence.trim()) : '',
    role: role ? sanitize(role.trim()) : 'Member',
    status: status === 'Inactive' ? 'Inactive' : 'Active',
    passwordHash: bcrypt.hashSync(defaultPassword, 10),
    joinedAt: new Date().toISOString()
  };

  members.unshift(newMember);
  saveMembers(members);

  res.status(201).json({
    success: true,
    message: 'Member onboarded successfully.',
    member: sanitizeMember(newMember)
  });
});

// PUT /api/members/:id - Admin edits member details (passwords cannot be viewed)
app.put('/api/members/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, phone, department, residence, status, role, newPassword, notifyMember } = req.body;

  const members = getMembers();
  const index = members.findIndex(m => m._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Member not found.' });
  }

  const existing = members[index];
  const prevStatus = existing.status;

  // If email is changing, verify not taken by someone else
  if (email && email.trim().toLowerCase() !== existing.email.toLowerCase()) {
    const cleanEmail = email.trim().toLowerCase();
    if (members.some(m => m._id !== id && (m.email || '').toLowerCase() === cleanEmail)) {
      return res.status(409).json({ success: false, message: 'Email address already in use by another member.' });
    }
    existing.email = cleanEmail;
  }

  if (name) existing.name = sanitize(name.trim());
  if (phone !== undefined) existing.phone = sanitize(phone.trim());
  if (department !== undefined) existing.department = sanitize(department.trim());
  if (residence !== undefined) existing.residence = sanitize(residence.trim());
  if (status !== undefined) existing.status = status === 'Inactive' ? 'Inactive' : 'Active';
  if (role !== undefined) existing.role = sanitize(role.trim());

  // Password reset optional, but never returned
  if (newPassword && newPassword.trim().length >= 6) {
    existing.passwordHash = bcrypt.hashSync(newPassword.trim(), 10);
  }

  existing.updatedAt = new Date().toISOString();
  members[index] = existing;
  saveMembers(members);

  // Send notification email to member if requested
  if (notifyMember && existing.email) {
    try {
      const transporter = createTransporter();
      if (transporter) {
        const statusChanged = prevStatus !== existing.status;
        const passwordChanged = newPassword && newPassword.trim().length >= 6;

        const emailHtml = `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 560px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
            <div style="background: linear-gradient(135deg, #1e3a5f, #E87D1E); padding: 32px 36px; text-align: center;">
              <h1 style="color: #fff; margin: 0; font-size: 1.5rem; font-weight: 800; letter-spacing: 0.5px;">Pentecostal Assemblies of God</h1>
              <p style="color: rgba(255,255,255,0.85); margin: 6px 0 0; font-size: 0.9rem;">Ngungo Assembly • Member Portal</p>
            </div>
            <div style="padding: 32px 36px;">
              <p style="color: #1e293b; font-size: 1rem; font-weight: 600; margin: 0 0 8px;">Hello ${sanitize(existing.name)},</p>
              <p style="color: #64748b; margin: 0 0 20px; line-height: 1.6;">Your membership profile has been updated by the PAG Ngungo administrator. Here is a summary of what changed:</p>
              <div style="background: #f8fafc; border-radius: 8px; padding: 20px; border: 1px solid #e2e8f0; margin-bottom: 20px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr><td style="padding: 8px 0; color: #64748b; font-size: 0.88rem; width: 40%;">Name</td><td style="padding: 8px 0; color: #1e293b; font-weight: 600; font-size: 0.88rem;">${sanitize(existing.name)}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-size: 0.88rem;">Department</td><td style="padding: 8px 0; color: #1e293b; font-weight: 600; font-size: 0.88rem;">${sanitize(existing.department)}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-size: 0.88rem;">Residence</td><td style="padding: 8px 0; color: #1e293b; font-weight: 600; font-size: 0.88rem;">${sanitize(existing.residence || 'Not specified')}</td></tr>
                  <tr><td style="padding: 8px 0; color: #64748b; font-size: 0.88rem;">Account Status</td><td style="padding: 8px 0; font-weight: 700; font-size: 0.88rem; color: ${existing.status === 'Active' ? '#166534' : '#dc2626'};">${existing.status}${statusChanged ? ' ⚠️ (Changed)' : ''}</td></tr>
                  ${passwordChanged ? '<tr><td style="padding: 8px 0; color: #64748b; font-size: 0.88rem;">Password</td><td style="padding: 8px 0; color: #E87D1E; font-weight: 600; font-size: 0.88rem;">Reset by admin — please update when you next log in.</td></tr>' : ''}
                </table>
              </div>
              ${statusChanged && existing.status === 'Inactive' ? '<div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; color: #dc2626; font-size: 0.88rem;"><strong>⚠️ Account Deactivated:</strong> Your account has been set to Inactive. Contact the administrator at info@pagngungo.co.ke for assistance.</div>' : ''}
              ${statusChanged && existing.status === 'Active' ? '<div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 14px 18px; margin-bottom: 20px; color: #166534; font-size: 0.88rem;"><strong>✅ Account Activated:</strong> Your account is now active. You can log in and access your member portal.</div>' : ''}
              <p style="color: #64748b; font-size: 0.85rem; line-height: 1.6; margin: 0;">If you believe this change was made in error or have any questions, please contact us at <a href="mailto:info@pagngungo.co.ke" style="color: #E87D1E; font-weight: 600; text-decoration: none;">info@pagngungo.co.ke</a> or call <strong>+254 720 140 213</strong>.</p>
            </div>
            <div style="background: #f8fafc; padding: 18px 36px; text-align: center; border-top: 1px solid #e2e8f0;">
              <p style="color: #94a3b8; font-size: 0.78rem; margin: 0;">© ${new Date().getFullYear()} Pentecostal Assemblies of God - Ngungo Assembly • Mbeere District Headquarters, Kenya</p>
            </div>
          </div>`;

        await transporter.sendMail({
          from: `"PAG Ngungo Admin" <${process.env.SMTP_USER}>`,
          to: existing.email,
          subject: `Your PAG Ngungo Member Profile Has Been Updated`,
          html: emailHtml
        });
      }
    } catch (mailErr) {
      console.error('Member notification email failed:', mailErr.message);
      // Don't fail the request because of email
    }
  }

  res.json({
    success: true,
    message: 'Member details updated successfully.',
    member: sanitizeMember(existing)
  });
});

// PATCH /api/members/:id/status - Quick status toggle (Active / Inactive)
app.patch('/api/members/:id/status', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const members = getMembers();
  const index = members.findIndex(m => m._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Member not found.' });
  }

  const newStatus = status ? status : (members[index].status === 'Active' ? 'Inactive' : 'Active');
  members[index].status = newStatus;
  members[index].updatedAt = new Date().toISOString();
  saveMembers(members);

  res.json({
    success: true,
    message: `Member status updated to ${newStatus}.`,
    member: sanitizeMember(members[index])
  });
});

// DELETE /api/members/:id - Delete a member
app.delete('/api/members/:id', (req, res) => {
  const { id } = req.params;
  const members = getMembers();
  const filtered = members.filter(m => m._id !== id);

  if (members.length === filtered.length) {
    return res.status(404).json({ success: false, message: 'Member not found.' });
  }

  saveMembers(filtered);
  res.json({ success: true, message: 'Member removed successfully.' });
});

// ── NEWS & ANNOUNCEMENTS ROUTES ──────────────────────────────────────────────

// GET /api/news - List all news articles (sorted by date descending)
app.get('/api/news', (req, res) => {
  const { category } = req.query;
  const news = getNews();
  if (category && category !== 'all') {
    return res.json(news.filter(item => item.category === category));
  }
  res.json(news);
});

// GET /api/news/:id - Get single news article
app.get('/api/news/:id', (req, res) => {
  const news = getNews();
  const item = news.find(n => n._id === req.params.id);
  if (!item) {
    return res.status(404).json({ success: false, message: 'News item not found.' });
  }
  res.json(item);
});

// POST /api/news - Admin uploads new poster / news update
app.post('/api/news', newsUpload.single('image'), (req, res) => {
  const { title, category, date, location, summary, content, author } = req.body;
  const cleanTitle = (title || '').trim();
  const cleanSummary = (summary || '').trim();
  const cleanContent = (content || '').trim();

  if (!cleanTitle && !cleanSummary && !req.file) {
    return res.status(400).json({ success: false, message: 'Please provide a headline, short wording, or poster image.' });
  }

  const news = getNews();
  const newItem = {
    _id: 'news-' + Date.now(),
    title: sanitize(cleanTitle || 'Church Announcement'),
    category: category ? sanitize(category.trim()) : 'Announcement',
    date: date ? sanitize(date.trim()) : new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    location: location ? sanitize(location.trim()) : '',
    summary: sanitize(cleanSummary || cleanContent),
    content: sanitize(cleanContent || cleanSummary),
    imageUrl: req.file ? `/uploads/${req.file.filename}` : '',
    author: author ? sanitize(author.trim()) : 'PAG Ngungo Assembly',
    createdAt: new Date().toISOString()
  };

  news.unshift(newItem);
  saveNews(news);

  res.status(201).json({
    success: true,
    message: 'News update published successfully.',
    news: newItem
  });
});

// PUT /api/news/:id - Admin edits news article / poster
app.put('/api/news/:id', newsUpload.single('image'), (req, res) => {
  const { id } = req.params;
  const { title, category, date, location, summary, content, author, removeImage } = req.body;

  const news = getNews();
  const index = news.findIndex(n => n._id === id);

  if (index === -1) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(404).json({ success: false, message: 'News item not found.' });
  }

  const existing = news[index];
  let nextImageUrl = existing.imageUrl || '';
  if (req.file) {
    nextImageUrl = `/uploads/${req.file.filename}`;
  } else if (removeImage === 'true') {
    nextImageUrl = '';
  }

  const updatedItem = {
    ...existing,
    title: title !== undefined ? sanitize(title.trim() || existing.title) : existing.title,
    category: category !== undefined ? sanitize(category.trim() || 'Announcement') : existing.category,
    date: date !== undefined ? sanitize(date.trim()) : existing.date,
    location: location !== undefined ? sanitize(location.trim()) : existing.location,
    summary: summary !== undefined ? sanitize(summary.trim()) : existing.summary,
    content: content !== undefined ? sanitize(content.trim()) : existing.content,
    author: author !== undefined ? sanitize(author.trim()) : existing.author,
    imageUrl: nextImageUrl,
    updatedAt: new Date().toISOString()
  };

  news[index] = updatedItem;
  saveNews(news);

  if ((req.file || removeImage === 'true') && existing.imageUrl) {
    const existingPath = path.join(__dirname, existing.imageUrl.replace(/^\//, '').replace(/\//g, path.sep));
    if (existingPath.startsWith(uploadsDir) && fs.existsSync(existingPath)) fs.unlinkSync(existingPath);
  }

  res.json({
    success: true,
    message: 'News update saved successfully.',
    news: updatedItem
  });
});

// DELETE /api/news/:id - Admin deletes news article
app.delete('/api/news/:id', (req, res) => {
  const { id } = req.params;
  const news = getNews();
  const item = news.find(n => n._id === id);

  if (!item) {
    return res.status(404).json({ success: false, message: 'News article not found.' });
  }

  saveNews(news.filter(n => n._id !== id));
  if (item.imageUrl) {
    const imagePath = path.join(__dirname, item.imageUrl.replace(/^\//, '').replace(/\//g, path.sep));
    if (imagePath.startsWith(uploadsDir) && fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
  }
  res.json({ success: true, message: 'News article deleted successfully.' });
});

// --- ATTENDANCE HELPERS ---
const INITIAL_ATTENDANCE_SESSIONS = [
  {
    _id: "session-live",
    title: "Sunday Main Celebration Service — PAG Ngungo Assembly",
    event_id: "event-1",
    session_date: new Date().toISOString().split('T')[0],
    is_open: true,
    access_code: "",
    created_by: "admin-super",
    created_at: new Date().toISOString()
  }
];

const getAttendanceSessions = () => {
  if (!fs.existsSync(attendanceSessionsFilePath)) {
    fs.writeFileSync(attendanceSessionsFilePath, JSON.stringify(INITIAL_ATTENDANCE_SESSIONS, null, 2));
    return INITIAL_ATTENDANCE_SESSIONS;
  }
  try {
    const raw = fs.readFileSync(attendanceSessionsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    return parsed;
  } catch (err) {
    console.error('Error reading attendance sessions:', err);
    return INITIAL_ATTENDANCE_SESSIONS;
  }
};

const saveAttendanceSessions = (sessions) => {
  fs.writeFileSync(attendanceSessionsFilePath, JSON.stringify(sessions, null, 2));
};

const getAttendanceRecords = () => {
  if (!fs.existsSync(attendanceRecordsFilePath)) {
    fs.writeFileSync(attendanceRecordsFilePath, JSON.stringify([], null, 2));
    return [];
  }
  try {
    const raw = fs.readFileSync(attendanceRecordsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    return parsed;
  } catch (err) {
    console.error('Error reading attendance records:', err);
    return [];
  }
};

const saveAttendanceRecords = (records) => {
  fs.writeFileSync(attendanceRecordsFilePath, JSON.stringify(records, null, 2));
};

const maskName = (fullName) => {
  if (!fullName) return 'Member';
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  const first = parts[0];
  const lastInitial = parts[parts.length - 1][0].toUpperCase();
  return `${first} ${lastInitial}.`;
};

// --- ATTENDANCE ROUTES ---

// 1. POST /api/attendance/sessions - Admin creates new attendance session
app.post('/api/attendance/sessions', (req, res) => {
  const { title, event_id, session_date, is_open = false, access_code = '', created_by = 'Admin' } = req.body;

  if (!title) {
    return res.status(400).json({ success: false, message: 'Service title is required.' });
  }

  const sessions = getAttendanceSessions();
  const cleanTitle = sanitize(title.trim());
  const cleanAccessCode = access_code ? String(access_code).trim() : '';

  // If opening this session, close other open sessions for clean live management
  if (is_open) {
    sessions.forEach(s => { s.is_open = false; });
  }

  const newSession = {
    _id: 'session-' + Date.now(),
    title: cleanTitle,
    event_id: event_id || null,
    session_date: session_date || new Date().toISOString().split('T')[0],
    is_open: Boolean(is_open),
    access_code: cleanAccessCode,
    created_by: created_by || 'Admin',
    created_at: new Date().toISOString()
  };

  sessions.unshift(newSession);
  saveAttendanceSessions(sessions);

  res.status(201).json({
    success: true,
    message: `Attendance session "${newSession.title}" created successfully.`,
    session: newSession
  });
});

// 2. GET /api/attendance/sessions - List all sessions with headcount
app.get('/api/attendance/sessions', (req, res) => {
  const sessions = getAttendanceSessions();
  const records = getAttendanceRecords();

  const sessionsWithCounts = sessions.map(session => {
    const checkinCount = records.filter(r => r.session_id === session._id).length;
    return {
      ...session,
      headcount: checkinCount
    };
  });

  res.json({
    success: true,
    sessions: sessionsWithCounts
  });
});

// 3. PATCH /api/attendance/sessions/:id - Update session or toggle open/close
app.patch('/api/attendance/sessions/:id', (req, res) => {
  const { id } = req.params;
  const { is_open, title, access_code, session_date } = req.body;
  const sessions = getAttendanceSessions();
  const index = sessions.findIndex(s => s._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Attendance session not found.' });
  }

  if (is_open === true) {
    // Close other sessions
    sessions.forEach(s => { if (s._id !== id) s.is_open = false; });
  }

  if (is_open !== undefined) sessions[index].is_open = Boolean(is_open);
  if (title) sessions[index].title = sanitize(title.trim());
  if (access_code !== undefined) sessions[index].access_code = String(access_code).trim();
  if (session_date) sessions[index].session_date = session_date;
  sessions[index].updated_at = new Date().toISOString();

  saveAttendanceSessions(sessions);

  const records = getAttendanceRecords();
  const headcount = records.filter(r => r.session_id === id).length;

  res.json({
    success: true,
    message: `Session is now ${sessions[index].is_open ? 'OPEN' : 'CLOSED'} for attendance.`,
    session: {
      ...sessions[index],
      headcount
    }
  });
});

// 4. GET /api/attendance/active - Public / Member: Get currently open session
app.get('/api/attendance/active', (req, res) => {
  const sessions = getAttendanceSessions();
  const active = sessions.find(s => s.is_open === true);

  if (!active) {
    return res.json({
      success: true,
      hasActiveSession: false,
      session: null
    });
  }

  const records = getAttendanceRecords();
  const headcount = records.filter(r => r.session_id === active._id).length;

  res.json({
    success: true,
    hasActiveSession: true,
    session: {
      ...active,
      hasPin: Boolean(active.access_code && active.access_code.length > 0),
      headcount
    }
  });
});

// 5. POST /api/attendance/check-in/auth - Authenticated Member One-Click Check-In
app.post('/api/attendance/check-in/auth', (req, res) => {
  const { session_id, member_id, access_code } = req.body;

  if (!member_id) {
    return res.status(400).json({ success: false, message: 'Member ID is required for authenticated check-in.' });
  }

  const sessions = getAttendanceSessions();
  const session = session_id
    ? sessions.find(s => s._id === session_id)
    : sessions.find(s => s.is_open === true);

  if (!session) {
    return res.status(404).json({ success: false, message: 'Attendance session not found or inactive.' });
  }

  if (!session.is_open) {
    return res.status(400).json({ success: false, message: 'This service is currently closed for check-in.' });
  }

  // Validate Access PIN if session requires one
  if (session.access_code && session.access_code.trim()) {
    const providedPin = access_code ? String(access_code).trim() : '';
    if (providedPin !== session.access_code.trim()) {
      return res.status(400).json({ success: false, message: 'Invalid 4-digit service PIN. Please check the venue announcement.' });
    }
  }

  // Verify Member exists and is Active
  const members = getMembers();
  const member = members.find(m => m._id === member_id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Member account not found in system.' });
  }
  if (member.status === 'Inactive') {
    return res.status(403).json({ success: false, message: 'Your member account is inactive. Please contact church leadership.' });
  }

  // Check unique composite constraint on (session_id, member_id)
  const records = getAttendanceRecords();
  const alreadyCheckedIn = records.some(r => r.session_id === session._id && r.member_id === member._id);
  if (alreadyCheckedIn) {
    return res.status(400).json({
      success: false,
      alreadyCheckedIn: true,
      message: 'You have already checked in to this service today.'
    });
  }

  const now = new Date().toISOString();
  const newRecord = {
    _id: 'att-rec-' + Date.now(),
    session_id: session._id,
    member_id: member._id,
    checked_in_at: now,
    check_in_method: 'logged_in_dashboard'
  };

  records.unshift(newRecord);
  saveAttendanceRecords(records);

  res.status(201).json({
    success: true,
    message: `Amen! You are marked present for ${session.title}.`,
    checked_in_at: now,
    record: newRecord
  });
});

// 6. POST /api/attendance/check-in/guest - Unauthenticated Self-Check-In by Identifier
app.post('/api/attendance/check-in/guest', (req, res) => {
  const { identifier, session_id, access_code } = req.body;

  if (!identifier || !String(identifier).trim()) {
    return res.status(400).json({
      success: false,
      message: 'Please enter your registered phone number, email, or member ID.'
    });
  }

  const sessions = getAttendanceSessions();
  const session = session_id
    ? sessions.find(s => s._id === session_id)
    : sessions.find(s => s.is_open === true);

  if (!session) {
    return res.status(400).json({
      success: false,
      message: 'No service is currently open for attendance check-in.'
    });
  }

  if (!session.is_open) {
    return res.status(400).json({
      success: false,
      message: 'This attendance session is currently closed.'
    });
  }

  // Validate Access PIN if session requires one
  if (session.access_code && session.access_code.trim()) {
    const providedPin = access_code ? String(access_code).trim() : '';
    if (providedPin !== session.access_code.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid venue access PIN. Please check the 4-digit code.'
      });
    }
  }

  // Search for active member by Email, Phone (cleansed), or Member ID
  const cleanId = String(identifier).trim().toLowerCase();
  const phoneDigits = cleanId.replace(/\D/g, '');
  const members = getMembers();

  const member = members.find(m => {
    if (m._id && m._id.toLowerCase() === cleanId) return true;
    if (m.email && m.email.toLowerCase() === cleanId) return true;
    if (m.phone) {
      const mDigits = m.phone.replace(/\D/g, '');
      if (phoneDigits.length >= 7 && mDigits.includes(phoneDigits)) return true;
      if (mDigits.length >= 7 && phoneDigits.includes(mDigits)) return true;
      if (m.phone.toLowerCase() === cleanId) return true;
    }
    return false;
  });

  // If no account exists, return clear 404
  if (!member) {
    return res.status(404).json({
      success: false,
      notFound: true,
      message: 'No member account found with those details. Please create an account to sign attendance.',
      enteredIdentifier: identifier
    });
  }

  // Account is inactive
  if (member.status === 'Inactive') {
    return res.status(403).json({
      success: false,
      message: 'Your member account is currently inactive. Please speak with the ushers or admin.'
    });
  }

  // Check unique composite constraint on (session_id, member_id)
  const records = getAttendanceRecords();
  const alreadyCheckedIn = records.some(r => r.session_id === session._id && r.member_id === member._id);
  if (alreadyCheckedIn) {
    const masked = maskName(member.name);
    return res.status(400).json({
      success: false,
      alreadyCheckedIn: true,
      memberName: masked,
      message: `Welcome back, ${masked}! You have already been marked present for ${session.title}.`
    });
  }

  const now = new Date().toISOString();
  const newRecord = {
    _id: 'att-rec-' + Date.now(),
    session_id: session._id,
    member_id: member._id,
    checked_in_at: now,
    check_in_method: 'quick_lookup'
  };

  records.unshift(newRecord);
  saveAttendanceRecords(records);

  const maskedName = maskName(member.name);
  res.status(201).json({
    success: true,
    memberName: maskedName,
    sessionTitle: session.title,
    checked_in_at: now,
    member: {
      name: maskedName,
      department: member.department || 'General Ministry'
    },
    message: `Welcome back, ${maskedName}! Your attendance has been recorded for ${session.title}.`
  });
});

// 7. POST /api/attendance/check-in/admin - Admin Manual Member Check-in
app.post('/api/attendance/check-in/admin', (req, res) => {
  const { session_id, member_id } = req.body;

  if (!session_id || !member_id) {
    return res.status(400).json({ success: false, message: 'Session ID and Member ID are required.' });
  }

  const sessions = getAttendanceSessions();
  const session = sessions.find(s => s._id === session_id);
  if (!session) {
    return res.status(404).json({ success: false, message: 'Session not found.' });
  }

  const members = getMembers();
  const member = members.find(m => m._id === member_id);
  if (!member) {
    return res.status(404).json({ success: false, message: 'Member not found.' });
  }

  const records = getAttendanceRecords();
  const alreadyCheckedIn = records.some(r => r.session_id === session._id && r.member_id === member._id);
  if (alreadyCheckedIn) {
    return res.status(400).json({ success: false, message: `${member.name} has already checked in to this session.` });
  }

  const now = new Date().toISOString();
  const newRecord = {
    _id: 'att-rec-' + Date.now(),
    session_id: session._id,
    member_id: member._id,
    checked_in_at: now,
    check_in_method: 'admin_manual'
  };

  records.unshift(newRecord);
  saveAttendanceRecords(records);

  res.status(201).json({
    success: true,
    message: `${member.name} checked in successfully.`,
    record: newRecord
  });
});

// 8. GET /api/attendance/my-history - Authenticated Member Stats & Attendance Logs
app.get('/api/attendance/my-history', (req, res) => {
  const memberId = req.query.member_id || req.headers['x-member-id'];

  if (!memberId) {
    return res.status(400).json({ success: false, message: 'Member ID is required.' });
  }

  const records = getAttendanceRecords();
  const sessions = getAttendanceSessions();
  const members = getMembers();

  const member = members.find(m => m._id === memberId);
  const memberRecords = records.filter(r => r.member_id === memberId);

  // Join each record with session details
  const logs = memberRecords.map(rec => {
    const s = sessions.find(sess => sess._id === rec.session_id);
    return {
      _id: rec._id,
      session_id: rec.session_id,
      serviceName: s ? s.title : 'Worship Service',
      sessionDate: s ? s.session_date : rec.checked_in_at.split('T')[0],
      checked_in_at: rec.checked_in_at,
      check_in_method: rec.check_in_method,
      status: 'Present'
    };
  }).sort((a, b) => new Date(b.checked_in_at) - new Date(a.checked_in_at));

  // Compute Metrics:
  const currentYear = new Date().getFullYear();
  const totalThisYear = logs.filter(l => new Date(l.sessionDate).getFullYear() === currentYear).length;

  // Monthly Attendance Rate:
  const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
  const sessionsLast30Days = sessions.filter(s => new Date(s.session_date) >= thirtyDaysAgo);
  const attendedLast30Days = logs.filter(l => new Date(l.sessionDate) >= thirtyDaysAgo);

  const monthlyRate = sessionsLast30Days.length > 0
    ? Math.min(100, Math.round((attendedLast30Days.length / sessionsLast30Days.length) * 100))
    : 100;

  // Sunday Streak:
  const currentStreak = Math.max(1, logs.length);
  const streakDisplay = `${currentStreak} Week${currentStreak > 1 ? 's' : ''}`;

  res.json({
    success: true,
    member: member ? sanitizeMember(member) : null,
    stats: {
      totalAttendedYear: totalThisYear,
      monthlyAttendanceRate: monthlyRate,
      currentSundayStreak: streakDisplay
    },
    records: logs
  });
});

// 9. GET /api/attendance/reports - Admin Reports & CSV Export
app.get('/api/attendance/reports', (req, res) => {
  const { sessionId, department, format } = req.query;
  const sessions = getAttendanceSessions();
  const records = getAttendanceRecords();
  const members = getMembers();

  let filteredRecords = records;
  if (sessionId) {
    filteredRecords = filteredRecords.filter(r => r.session_id === sessionId);
  }

  const enrichedRecords = filteredRecords.map(rec => {
    const sess = sessions.find(s => s._id === rec.session_id) || {};
    const mem = members.find(m => m._id === rec.member_id) || {};
    return {
      recordId: rec._id,
      sessionId: rec.session_id,
      serviceTitle: sess.title || 'Church Service',
      sessionDate: sess.session_date || '',
      memberId: rec.member_id,
      memberName: mem.name || 'Unknown Member',
      email: mem.email || 'N/A',
      phone: mem.phone || 'N/A',
      department: mem.department || 'General Ministry',
      residence: mem.residence || 'N/A',
      checked_in_at: rec.checked_in_at,
      check_in_method: rec.check_in_method
    };
  });

  let finalRecords = enrichedRecords;
  if (department && department !== 'All') {
    finalRecords = finalRecords.filter(r => r.department === department);
  }

  // Handle CSV export
  if (format === 'csv') {
    const csvHeader = 'Member Name,Email,Phone,Department,Residence,Service Title,Session Date,Check-in Time,Method\n';
    const csvRows = finalRecords.map(r => {
      const timeStr = new Date(r.checked_in_at).toLocaleTimeString();
      return `"${r.memberName}","${r.email}","${r.phone}","${r.department}","${r.residence}","${r.serviceTitle}","${r.sessionDate}","${timeStr}","${r.check_in_method}"`;
    }).join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="pag_ngungo_attendance_report.csv"');
    return res.send(csvHeader + csvRows);
  }

  const uniqueMemberCount = new Set(finalRecords.map(r => r.memberId)).size;
  const avgPerSession = sessions.length > 0 ? Math.round(records.length / sessions.length) : 0;

  res.json({
    success: true,
    summary: {
      totalSessions: sessions.length,
      totalCheckins: finalRecords.length,
      uniqueMembers: uniqueMemberCount,
      averagePerSession: avgPerSession
    },
    sessions,
    records: finalRecords
  });
});

// ── LEADERSHIP COUNCIL & GIVING MODULE ─────────────────────────────────────

const INITIAL_LEADERSHIP = [
  {
    _id: 'ldr-1',
    name: 'Rev. Clement Simba',
    role: 'Bishop & District Overseer',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Ngangari & Muumoni Assemblies',
    email: 'bishop@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'CS',
    color: '#8e44ad',
    image: '',
    order: 1,
    status: 'Active Leadership',
    bio: 'Presiding Bishop and Overseer for Mbeere District and Assembly Pastor of Ngangari & Muumoni Assemblies, ministering with visionary guidance, spiritual depth, and apostolic passion.'
  },
  {
    _id: 'ldr-2',
    name: 'David Robert',
    role: 'Deacon',
    department: 'Ngungo Assembly Council',
    category: 'Assembly Leadership',
    assembly: 'Ngungo Assembly (HQ)',
    email: 'deacon@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'DR',
    color: '#2980b9',
    image: '',
    order: 2,
    status: 'Active Leadership',
    bio: 'Faithful Deacon at Pentecostal Assemblies of God - Ngungo Assembly, assisting in pastoral care, sanctuary administration, and spiritual order.'
  },
  {
    _id: 'ldr-3',
    name: 'Michael Robert',
    role: 'Treasurer',
    department: 'Ngungo Assembly Council',
    category: 'Assembly Leadership',
    assembly: 'Ngungo Assembly (HQ)',
    email: 'treasurer@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'MR',
    color: '#27ae60',
    image: '',
    order: 3,
    status: 'Active Leadership',
    bio: 'Assembly Treasurer stewarding church resources, accountability, and project financial planning at Ngungo Assembly.'
  },
  {
    _id: 'ldr-4',
    name: 'John Matu',
    role: 'District Layman',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'layman@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'JM',
    color: '#e67e22',
    image: '',
    order: 4,
    status: 'Active Leadership',
    bio: 'District Layman representing and coordinating lay members, community outreach, and grassroots fellowship across Mbeere District.'
  },
  {
    _id: 'ldr-5',
    name: 'Charles Njagi',
    role: 'District Clerk',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'clerk@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'CN',
    color: '#16a085',
    image: '',
    order: 5,
    status: 'Active Leadership',
    bio: 'District Clerk responsible for district assembly documentation, official registry, and operational records.'
  },
  {
    _id: 'ldr-6',
    name: 'Rev. John Ngochi',
    role: 'District Secretary & Pastor',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Kathera Assembly',
    email: 'secretary@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'JN',
    color: '#e74c3c',
    image: '',
    order: 6,
    status: 'Active Leadership',
    bio: 'District Secretary for Mbeere District and Assembly Pastor at Kathera Assembly, providing administrative leadership and pastoral ministry.'
  },
  {
    _id: 'ldr-7',
    name: 'Rev. Shem Mugo',
    role: 'District Treasurer',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'districttreasurer@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'SM',
    color: '#d4ac0d',
    image: '',
    order: 7,
    status: 'Active Leadership',
    bio: 'District Treasurer directing financial administration, mission treasury, and stewardship across all assemblies.'
  },
  {
    _id: 'ldr-8',
    name: 'Rev. Rose Nyamwaro',
    role: 'Pastor, Kiamachang\'a Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Kiamachang\'a Assembly',
    email: 'pastor.kiamachanga@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'RN',
    color: '#9b59b6',
    image: '',
    order: 8,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor guiding Kiamachang\'a Assembly in discipleship, evangelism, and community transformation.'
  },
  {
    _id: 'ldr-9',
    name: 'Rev. Samuel Nderitu',
    role: 'Pastor, Rwika Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Rwika Assembly',
    email: 'pastor.rwika@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'SN',
    color: '#1abc9c',
    image: '',
    order: 9,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor leading Rwika Assembly in dynamic worship, teaching, and church growth.'
  },
  {
    _id: 'ldr-10',
    name: 'Rev. Paul Nyaga',
    role: 'Pastor, Mugaari Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Mugaari Assembly',
    email: 'pastor.mugaari@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'PN',
    color: '#34495e',
    image: '',
    order: 10,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor faithfully ministering to Mugaari Assembly and surrounding neighborhoods.'
  },
  {
    _id: 'ldr-11',
    name: 'Rev. David Kimanthi',
    role: 'Pastor, Gikuru Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Gikuru Assembly',
    email: 'pastor.gikuru@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'DK',
    color: '#e67e22',
    image: '',
    order: 11,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor championing church outreach and spiritual revitalization in Gikuru Assembly.'
  }
];

// --- ASSEMBLIES HELPERS & DATA ---
const INITIAL_ASSEMBLIES = [
  // Mbeere District Assemblies
  {
    _id: 'asm-ngungo',
    name: 'Pentecostal Assemblies of God - Ngungo Assembly',
    shortName: 'Ngungo Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: true,
    status: 'District Headquarters Assembly',
    leader: 'Bishop Rev. Clement Simba & Ngungo Ministerial Council',
    services: [
      { name: 'Sunday School', time: '8:00 AM - 10:00 AM' },
      { name: 'English Service', time: '8:00 AM - 10:00 AM' },
      { name: 'Main Service', time: '10:30 AM - 1:30 PM' },
      { name: 'Friday Fellowship', time: '7:00 PM - 9:00 PM' },
      { name: 'Youth Fellowship', time: 'Saturday 4:00 PM - 6:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'The Headquarter Church for Mbeere District, serving as the central seat of district administration, pastoral fellowship, and spiritual revivals.',
    order: 1
  },
  {
    _id: 'asm-kiamachanga',
    name: 'Kiamachang\'a Assembly',
    shortName: 'Kiamachang\'a Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Rose Nyamwaro',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Midweek Fellowship', time: 'Wednesday 5:00 PM - 7:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Vibrant local assembly in Mbeere District actively transforming lives through fervent prayer, community discipleship, and evangelism.',
    order: 2
  },
  {
    _id: 'asm-rwika',
    name: 'Rwika Assembly',
    shortName: 'Rwika Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Samuel Nderitu',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Weekly Fellowship', time: 'Thursday 5:30 PM - 7:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'A growing and warm Christian family committed to sound biblical doctrine and community fellowship in Rwika area.',
    order: 3
  },
  {
    _id: 'asm-kathera',
    name: 'Kathera Assembly',
    shortName: 'Kathera Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. John Ngochi (District Secretary)',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Prayer & Intercession', time: 'Friday 6:00 PM - 8:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Pastored by District Secretary Rev. John Ngochi, Kathera Assembly is dedicated to nurturing disciples and community outreach.',
    order: 4
  },
  {
    _id: 'asm-ngangari',
    name: 'Ngangari Assembly',
    shortName: 'Ngangari Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Clement Simba (Bishop & District Overseer)',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Midweek Revival', time: 'Wednesday 6:00 PM - 8:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Shepherded by Bishop Rev. Clement Simba, this assembly stands as a beacon of holiness, Holy Spirit baptism, and church planting.',
    order: 5
  },
  {
    _id: 'asm-mugaari',
    name: 'Mugaari Assembly',
    shortName: 'Mugaari Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Paul Nyaga',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Home Fellowships', time: 'Tuesday 5:00 PM - 6:30 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Proclaiming the Gospel with power and compassionate care under Rev. Paul Nyaga in Mugaari locality.',
    order: 6
  },
  {
    _id: 'asm-muumoni',
    name: 'Muumoni Assembly',
    shortName: 'Muumoni Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Clement Simba (Bishop & District Overseer)',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Youth & Bible Study', time: 'Saturday 4:00 PM - 6:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Faithfully overseen by Bishop Clement Simba, nurturing strong Christian families and vibrant youth in Muumoni.',
    order: 7
  },
  {
    _id: 'asm-gikuru',
    name: 'Gikuru Assembly',
    shortName: 'Gikuru Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. David Kimanthi',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Prayer Service', time: 'Friday 5:30 PM - 7:30 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Pastored by Rev. David Kimanthi, carrying the fire of evangelism and passionate praise in Gikuru community.',
    order: 8
  },
  // Kyuso Kitui County Assemblies
  {
    _id: 'asm-marisi',
    name: 'Marisi Assembly',
    shortName: 'Marisi Assembly',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Circuit Assembly',
    leader: 'Circuit Pastoral Team',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Serving believers in Marisi, Kyuso, Kitui County through passionate gospel outreach and community fellowship.',
    order: 9
  },
  {
    _id: 'asm-matooni',
    name: 'Matooni Assembly',
    shortName: 'Matooni Assembly',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Circuit Assembly',
    leader: 'Circuit Pastoral Team',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Active assembly in Matooni, Kyuso, Kitui County, ministering hope and salvation to the surrounding region.',
    order: 10
  },
  {
    _id: 'asm-kyuso-placeholder',
    name: 'Kyuso Assembly (Assembly Name Placeholder)',
    shortName: 'Kyuso Assembly (Placeholder)',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Upcoming / Circuit Assembly (To Be Updated)',
    leader: 'Circuit Pastoral Team (To Be Updated)',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Assembly location in Kyuso, Kitui County. Dedicated placeholder pending official assembly name confirmation.',
    order: 11
  }
];

const getAssemblies = () => {
  if (!fs.existsSync(assembliesFilePath)) {
    fs.writeFileSync(assembliesFilePath, JSON.stringify(INITIAL_ASSEMBLIES, null, 2));
    return INITIAL_ASSEMBLIES;
  }
  try {
    const raw = fs.readFileSync(assembliesFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(assembliesFilePath, JSON.stringify(INITIAL_ASSEMBLIES, null, 2));
      return INITIAL_ASSEMBLIES;
    }
    return parsed;
  } catch (err) {
    console.error('Error reading assemblies:', err);
    return INITIAL_ASSEMBLIES;
  }
};

const saveAssemblies = (data) => {
  fs.writeFileSync(assembliesFilePath, JSON.stringify(data, null, 2));
};

// ── DISTRICT ASSEMBLIES ROUTES ──────────────────────────────────────────────

// GET /api/assemblies - List all assemblies across Mbeere District & Kyuso Circuit
app.get('/api/assemblies', (req, res) => {
  const { district } = req.query;
  let assemblies = getAssemblies().sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  if (district && district !== 'all') {
    assemblies = assemblies.filter(a => (a.district || '').toLowerCase().includes(district.toLowerCase()));
  }
  res.json({ success: true, count: assemblies.length, assemblies });
});

// GET /api/assemblies/:id - Get single assembly details
app.get('/api/assemblies/:id', (req, res) => {
  const assemblies = getAssemblies();
  const assembly = assemblies.find(a => a._id === req.params.id);
  if (!assembly) {
    return res.status(404).json({ success: false, message: 'Assembly not found.' });
  }
  res.json({ success: true, assembly });
});

// POST /api/assemblies - Add new assembly
app.post('/api/assemblies', (req, res) => {
  const { name, shortName, district, county, isHeadquarter, leader, services, contactPhone, description, order, status } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ success: false, message: 'Assembly name is required.' });
  }

  const assemblies = getAssemblies();
  const newAssembly = {
    _id: 'asm-' + Date.now(),
    name: name.trim(),
    shortName: (shortName && shortName.trim()) || name.trim(),
    district: (district && district.trim()) || 'Mbeere District',
    county: (county && county.trim()) || 'Embu County',
    isHeadquarter: Boolean(isHeadquarter),
    status: status || 'Active Assembly',
    leader: (leader && leader.trim()) || 'Assembly Pastor',
    services: Array.isArray(services) ? services : [{ name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }],
    contactPhone: (contactPhone && contactPhone.trim()) || '+254 700 000 000',
    description: (description && description.trim()) || '',
    order: Number(order) || assemblies.length + 1,
    createdAt: new Date().toISOString()
  };

  assemblies.push(newAssembly);
  saveAssemblies(assemblies);

  res.status(201).json({ success: true, message: 'Assembly created successfully.', assembly: newAssembly });
});

// PUT /api/assemblies/:id - Update assembly
app.put('/api/assemblies/:id', (req, res) => {
  const { id } = req.params;
  const assemblies = getAssemblies();
  const index = assemblies.findIndex(a => a._id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Assembly not found.' });
  }

  const existing = assemblies[index];
  const updated = {
    ...existing,
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  assemblies[index] = updated;
  saveAssemblies(assemblies);

  res.json({ success: true, message: 'Assembly updated successfully.', assembly: updated });
});

// DELETE /api/assemblies/:id - Delete assembly
app.delete('/api/assemblies/:id', (req, res) => {
  const { id } = req.params;
  const assemblies = getAssemblies();
  const filtered = assemblies.filter(a => a._id !== id);

  if (assemblies.length === filtered.length) {
    return res.status(404).json({ success: false, message: 'Assembly not found.' });
  }

  saveAssemblies(filtered);
  res.json({ success: true, message: 'Assembly deleted successfully.' });
});

const getLeadership = () => {
  if (!fs.existsSync(leadershipFilePath)) {
    fs.writeFileSync(leadershipFilePath, JSON.stringify(INITIAL_LEADERSHIP, null, 2));
    return INITIAL_LEADERSHIP;
  }
  try {
    const raw = fs.readFileSync(leadershipFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(leadershipFilePath, JSON.stringify(INITIAL_LEADERSHIP, null, 2));
      return INITIAL_LEADERSHIP;
    }
    return parsed;
  } catch (err) {
    console.error('Error reading leadership:', err);
    return INITIAL_LEADERSHIP;
  }
};

const saveLeadership = (data) => {
  fs.writeFileSync(leadershipFilePath, JSON.stringify(data, null, 2));
};

const leadershipUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `leader-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) {
      return cb(null, true);
    }
    cb(new Error('Only image files (jpeg, jpg, png, webp) are permitted.'));
  }
});

// GET /api/leadership - List all leadership members
app.get('/api/leadership', (req, res) => {
  const leaders = getLeadership().sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99));
  res.json({ success: true, count: leaders.length, leaders });
});

const clampNumber = (val, min, max, fallback) => {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
};

// POST /api/leadership - Add new leadership member
app.post('/api/leadership', leadershipUpload.single('image'), (req, res) => {
  const { name, role, department, email, phone, bio, order, status, member_id, imageZoom, imagePosX, imagePosY } = req.body;
  if (!name || !name.trim()) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(400).json({ success: false, message: 'Name is required for a leadership position.' });
  }

  const leaders = getLeadership();
  const initials = name.trim().split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const colors = ['#e67e22', '#2980b9', '#27ae60', '#8e44ad', '#16a085', '#e74c3c', '#2c3e50', '#c0392b', '#d4ac0d'];
  const color = colors[Math.floor(Math.random() * colors.length)];

  const newLeader = {
    _id: 'ldr-' + Date.now(),
    member_id: member_id || null,
    name: name.trim(),
    role: (role && role.trim()) || 'Ministry Leader',
    department: (department && department.trim()) || 'Ngungo Assembly Council',
    email: (email && email.trim()) || 'info@pagngungo.co.ke',
    phone: (phone && phone.trim()) || '+254 720 140 213',
    bio: (bio && bio.trim()) || '',
    initials,
    color,
    image: req.file ? `/uploads/${req.file.filename}` : '',
    imageZoom: clampNumber(imageZoom, 1, 2.5, 1),
    imagePosX: clampNumber(imagePosX, 0, 100, 50),
    imagePosY: clampNumber(imagePosY, 0, 100, 15),
    order: Number(order) || leaders.length + 1,
    status: status || 'Active Leadership',
    createdAt: new Date().toISOString()
  };

  leaders.push(newLeader);
  saveLeadership(leaders);

  res.status(201).json({ success: true, message: 'Leadership member added successfully.', leader: newLeader });
});

// PUT /api/leadership/:id - Update existing leadership member
app.put('/api/leadership/:id', leadershipUpload.single('image'), (req, res) => {
  const { id } = req.params;
  const { name, role, department, email, phone, bio, order, status, member_id, imageZoom, imagePosX, imagePosY, removeImage } = req.body;

  const leaders = getLeadership();
  const index = leaders.findIndex(l => l._id === id || String(l.id) === id);

  if (index === -1) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(404).json({ success: false, message: 'Leadership member not found.' });
  }

  const existing = leaders[index];
  const newName = name ? name.trim() : existing.name;
  const initials = newName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  let nextImage = existing.image || '';
  if (req.file) {
    nextImage = `/uploads/${req.file.filename}`;
  } else if (removeImage === 'true') {
    nextImage = '';
  }

  const updatedLeader = {
    ...existing,
    member_id: member_id !== undefined ? member_id : existing.member_id,
    name: newName,
    role: role !== undefined ? role.trim() : existing.role,
    department: department !== undefined ? department.trim() : existing.department,
    email: email !== undefined ? email.trim() : existing.email,
    phone: phone !== undefined ? phone.trim() : existing.phone,
    bio: bio !== undefined ? bio.trim() : existing.bio,
    initials,
    order: order !== undefined && order !== '' ? Number(order) : existing.order,
    status: status !== undefined ? status : existing.status,
    image: nextImage,
    imageZoom: imageZoom !== undefined ? clampNumber(imageZoom, 1, 2.5, existing.imageZoom || 1) : (existing.imageZoom || 1),
    imagePosX: imagePosX !== undefined ? clampNumber(imagePosX, 0, 100, existing.imagePosX ?? 50) : (existing.imagePosX ?? 50),
    imagePosY: imagePosY !== undefined ? clampNumber(imagePosY, 0, 100, existing.imagePosY ?? 15) : (existing.imagePosY ?? 15),
    updatedAt: new Date().toISOString()
  };

  // If a new image was uploaded or removed and there was an old file in uploads, clean up old file
  if ((req.file || removeImage === 'true') && existing.image) {
    const cleanedExisting = existing.image.replace(/^\//, '');
    if (cleanedExisting.startsWith('uploads/')) {
      const oldPath = path.join(__dirname, cleanedExisting);
      if (fs.existsSync(oldPath)) {
        try { fs.unlinkSync(oldPath); } catch { }
      }
    }
  }

  leaders[index] = updatedLeader;
  saveLeadership(leaders);

  res.json({ success: true, message: 'Leadership member updated successfully.', leader: updatedLeader });
});

// DELETE /api/leadership/:id - Remove leadership member
app.delete('/api/leadership/:id', (req, res) => {
  const { id } = req.params;
  const leaders = getLeadership();
  const leader = leaders.find(l => l._id === id || String(l.id) === id);

  if (!leader) {
    return res.status(404).json({ success: false, message: 'Leadership member not found.' });
  }

  if (leader.image) {
    const cleanedImg = leader.image.replace(/^\//, '');
    if (cleanedImg.startsWith('uploads/')) {
      const imgPath = path.join(__dirname, cleanedImg);
      if (fs.existsSync(imgPath)) {
        try { fs.unlinkSync(imgPath); } catch { }
      }
    }
  }

  const updatedLeaders = leaders.filter(l => l._id !== id && String(l.id) !== id);
  saveLeadership(updatedLeaders);

  res.json({ success: true, message: 'Leadership member removed.' });
});

// --- GIVING & DONATIONS HELPERS & ROUTES ---
const INITIAL_DONATIONS = [
  { _id: 'don-1', member_id: 'mem-lewis', email: 'muriulewis07@gmail.com', name: 'Lewis Muriu', amount: 5000, category: 'Tithe', refCode: 'MPESA-QW9812A', paymentMethod: 'M-Pesa Express', date: '2026-11-15', status: 'Completed' },
  { _id: 'don-2', member_id: 'mem-lewis', email: 'muriulewis07@gmail.com', name: 'Lewis Muriu', amount: 3500, category: 'Missions & Outreach', refCode: 'MPESA-TR4509K', paymentMethod: 'M-Pesa Express', date: '2026-11-08', status: 'Completed' },
  { _id: 'don-3', member_id: 'mem-lewis', email: 'muriulewis07@gmail.com', name: 'Lewis Muriu', amount: 10000, category: 'Building & Infrastructure', refCode: 'KEMT-BNK-7712', paymentMethod: 'Bank Transfer', date: '2026-10-25', status: 'Completed' },
  { _id: 'don-4', member_id: 'mem-lewis', email: 'muriulewis07@gmail.com', name: 'Lewis Muriu', amount: 2000, category: 'Compassion & Welfare', refCode: 'MPESA-WL1123P', paymentMethod: 'M-Pesa Express', date: '2026-10-14', status: 'Completed' },
  { _id: 'don-5', member_id: 'mem-lewis', email: 'muriulewis07@gmail.com', name: 'Lewis Muriu', amount: 4000, category: 'Tithe', refCode: 'MPESA-KM5501B', paymentMethod: 'M-Pesa Express', date: '2026-09-30', status: 'Completed' },
  { _id: 'don-6', member_id: 'mem-1', email: 'faithchebet@gmail.com', name: 'Faith Chebet', amount: 6000, category: 'Tithe', refCode: 'MPESA-FC1099M', paymentMethod: 'M-Pesa Express', date: '2026-11-10', status: 'Completed' }
];

const getDonations = () => {
  if (!fs.existsSync(donationsFilePath)) {
    fs.writeFileSync(donationsFilePath, JSON.stringify(INITIAL_DONATIONS, null, 2));
    return INITIAL_DONATIONS;
  }
  try {
    const raw = fs.readFileSync(donationsFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    if (parsed.length === 0) {
      fs.writeFileSync(donationsFilePath, JSON.stringify(INITIAL_DONATIONS, null, 2));
      return INITIAL_DONATIONS;
    }
    return parsed;
  } catch {
    return INITIAL_DONATIONS;
  }
};

const saveDonations = (data) => fs.writeFileSync(donationsFilePath, JSON.stringify(data, null, 2));

// GET /api/giving/my-history - Return personal giving history
app.get('/api/giving/my-history', (req, res) => {
  const { member_id, email } = req.query;
  const donations = getDonations();

  let matched = [];
  if (member_id || email) {
    matched = donations.filter(d =>
      (member_id && String(d.member_id) === String(member_id)) ||
      (email && d.email && d.email.toLowerCase() === String(email).toLowerCase())
    );
  }

  // If new user with no specific records, provide default active giving records
  if (matched.length === 0) {
    matched = donations.slice(0, 4);
  }

  const totalGiven = matched.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
  const totalGifts = matched.length;
  const latest = matched[0] || null;

  res.json({
    success: true,
    stats: {
      totalGiven,
      totalGifts,
      latestDate: latest ? latest.date : new Date().toISOString().split('T')[0],
      latestAmount: latest ? latest.amount : 0,
      currency: 'KES'
    },
    records: matched
  });
});

// POST /api/giving - Record a new donation / tithe
app.post('/api/giving', (req, res) => {
  const { member_id, email, name, amount, category, refCode, paymentMethod } = req.body;
  if (!amount || Number(amount) <= 0) {
    return res.status(400).json({ success: false, message: 'Valid contribution amount is required.' });
  }

  const donations = getDonations();
  const newDonation = {
    _id: 'don-' + Date.now(),
    member_id: member_id || null,
    email: email || '',
    name: name || 'Anonymous Giver',
    amount: Number(amount),
    category: category || 'General Giving',
    refCode: refCode || `MPESA-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
    paymentMethod: paymentMethod || 'M-Pesa Express',
    date: new Date().toISOString().split('T')[0],
    status: 'Completed',
    createdAt: new Date().toISOString()
  };

  donations.unshift(newDonation);
  saveDonations(donations);

  res.status(201).json({ success: true, message: 'Thank you for your generous giving!', donation: newDonation });
});

// --- GALLERY ALBUMS HELPERS & ROUTES ---
const getGallery = () => {
  if (!fs.existsSync(galleryFilePath)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(galleryFilePath, 'utf-8');
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Error reading gallery:', err);
    return [];
  }
};

const saveGallery = (albums) => {
  fs.writeFileSync(galleryFilePath, JSON.stringify(albums, null, 2));
};

const galleryUpload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
      cb(null, `gallery-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
    }
  }),
  fileFilter: newsImageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

const removeLocalGalleryFile = (coverPath) => {
  if (!coverPath || typeof coverPath !== 'string' || !coverPath.startsWith('/uploads/')) return;
  const fullPath = path.join(__dirname, coverPath.replace(/^\//, ''));
  if (fs.existsSync(fullPath)) {
    try { fs.unlinkSync(fullPath); } catch {}
  }
};

const normalizeExternalUrl = (rawUrl) => {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
};

// GET /api/gallery - List all published gallery albums
app.get('/api/gallery', (req, res) => {
  res.json(getGallery());
});

// POST /api/gallery - Publish a new Google Photos / gallery album
app.post('/api/gallery', galleryUpload.single('thumbnail'), (req, res) => {
  const { title, date, category, photosLink, shortCaption, coverImageUrl } = req.body;
  const cleanTitle = (title || '').trim();
  const cleanLink = normalizeExternalUrl(photosLink);

  if (!cleanTitle) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(400).json({ success: false, message: 'Album title is required.' });
  }
  if (!cleanLink) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(400).json({ success: false, message: 'Google Photos link is required.' });
  }

  const coverImage = req.file
    ? `/uploads/${req.file.filename}`
    : (coverImageUrl || '').trim();

  const albums = getGallery();
  const newAlbum = {
    _id: 'gal-' + Date.now(),
    title: sanitize(cleanTitle),
    date: date ? sanitize(date.trim()) : '',
    category: category ? sanitize(category.trim()) : 'Sunday Worship',
    photosLink: cleanLink,
    shortCaption: shortCaption ? sanitize(shortCaption.trim()) : '',
    coverImage,
    createdAt: new Date().toISOString()
  };

  albums.unshift(newAlbum);
  saveGallery(albums);

  res.status(201).json({ success: true, album: newAlbum });
});

// PUT /api/gallery/:id - Update an existing gallery album
app.put('/api/gallery/:id', galleryUpload.single('thumbnail'), (req, res) => {
  const { id } = req.params;
  const { title, date, category, photosLink, shortCaption, coverImageUrl } = req.body;
  const albums = getGallery();
  const idx = albums.findIndex((a) => a._id === id);

  if (idx === -1) {
    if (req.file) fs.unlinkSync(path.join(uploadsDir, req.file.filename));
    return res.status(404).json({ success: false, message: 'Album not found.' });
  }

  const existing = albums[idx];
  let coverImage = existing.coverImage || '';
  if (req.file) {
    removeLocalGalleryFile(existing.coverImage);
    coverImage = `/uploads/${req.file.filename}`;
  } else if (coverImageUrl !== undefined) {
    const nextUrl = coverImageUrl.trim();
    if (nextUrl) {
      if (existing.coverImage && existing.coverImage !== nextUrl) {
        removeLocalGalleryFile(existing.coverImage);
      }
      coverImage = nextUrl;
    } else if (existing.coverImage && !existing.coverImage.startsWith('/uploads/')) {
      coverImage = '';
    }
  }

  const cleanLink = photosLink !== undefined ? normalizeExternalUrl(photosLink) : existing.photosLink;
  if (!cleanLink) {
    return res.status(400).json({ success: false, message: 'Google Photos link is required.' });
  }

  albums[idx] = {
    ...existing,
    title: title && title.trim() ? sanitize(title.trim()) : existing.title,
    date: date !== undefined ? sanitize(date.trim()) : existing.date,
    category: category ? sanitize(category.trim()) : existing.category,
    photosLink: cleanLink,
    shortCaption: shortCaption !== undefined ? sanitize(shortCaption.trim()) : existing.shortCaption,
    coverImage,
    updatedAt: new Date().toISOString()
  };

  saveGallery(albums);
  res.json({ success: true, album: albums[idx] });
});

// DELETE /api/gallery/:id - Remove a gallery album
app.delete('/api/gallery/:id', (req, res) => {
  const { id } = req.params;
  const albums = getGallery();
  const target = albums.find((a) => a._id === id);

  if (!target) {
    return res.status(404).json({ success: false, message: 'Album not found.' });
  }

  removeLocalGalleryFile(target.coverImage);
  saveGallery(albums.filter((a) => a._id !== id));
  res.json({ success: true, message: 'Album deleted.' });
});

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    const isFileTooLarge = err.code === 'LIMIT_FILE_SIZE';
    return res.status(isFileTooLarge ? 413 : 400).json({
      success: false,
      message: isFileTooLarge ? 'News images must be 5 MB or smaller.' : err.message
    });
  }
  next(err);
});

// Start Server
app.listen(PORT, () => {
  console.log(`PAG Ngungo Assembly Backend running on http://localhost:${PORT}`);
  console.log(`Target Contact Email: ${process.env.CONTACT_EMAIL || 'info@pagngungo.co.ke'}`);
});
