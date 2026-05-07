require('dotenv').config();

const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');

const User = require('./models/User');
const LearningModule = require('./models/LearningModule');
const ScamExample = require('./models/ScamExample');
const Tip = require('./models/Tip');
const Alert = require('./models/Alert');

const ADMIN_EMAIL = 'admin@cybersafe.com';
const ADMIN_PASSWORD = 'Admin@1234';

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
}

async function seed() {
  await connectDB();

  console.log('[seed] clearing collections...');
  await Promise.all([
    User.deleteMany({}),
    LearningModule.deleteMany({}),
    ScamExample.deleteMany({}),
    Tip.deleteMany({}),
    Alert.deleteMany({})
  ]);

  console.log('[seed] creating admin...');
  const admin = await User.create({
    email: ADMIN_EMAIL,
    passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 12),
    role: 'admin',
    language: 'en'
  });

  console.log('[seed] creating learning modules...');
  const modules = [
    {
      title: 'Phishing 101: Spot the bait',
      description: 'Learn how phishing works and the signals scammers leave behind.',
      category: 'phishing',
      difficulty: 'beginner',
      readTime: 6,
      content:
        '<h2>What is phishing?</h2><p>Phishing tricks you into sharing passwords, OTPs, or banking details.</p><h3>Key red flags</h3><ul><li>Urgency and fear</li><li>Suspicious links</li><li>Spelling mistakes</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=XBkzBrXlle0',
      tags: ['email', 'links', 'otp'],
      language: 'en'
    },
    {
      title: 'Strong Passwords & Managers',
      description: 'Build strong passwords and store them safely.',
      category: 'password',
      difficulty: 'beginner',
      readTime: 7,
      content:
        '<h2>Use unique passwords</h2><p>Never reuse passwords across sites.</p><h3>Best practice</h3><ul><li>Use a password manager</li><li>Enable MFA</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=3NjQ9b3pgIg',
      tags: ['mfa', 'password-manager'],
      language: 'en'
    },
    {
      title: 'Social Engineering: Manipulation tactics',
      description: 'How attackers exploit trust and emotions.',
      category: 'social-engineering',
      difficulty: 'intermediate',
      readTime: 8,
      content:
        '<h2>Attackers target humans</h2><p>They may impersonate support staff or officials.</p><ul><li>Verify identities</li><li>Never share OTP</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=lqvV0xG7eF0',
      tags: ['impersonation', 'support-scam'],
      language: 'en'
    },
    {
      title: 'Safe Browsing Basics',
      description: 'Avoid malicious websites and browser traps.',
      category: 'browsing',
      difficulty: 'beginner',
      readTime: 5,
      content:
        '<h2>Check URLs</h2><p>Look for typos and unusual domains.</p><ul><li>Use HTTPS</li><li>Keep browser updated</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=HxySrSbSY7o',
      tags: ['browser', 'https'],
      language: 'en'
    },
    {
      title: 'UPI Fraud: Common patterns',
      description: 'Understand collect requests, QR traps, and “refund” scams.',
      category: 'upi-fraud',
      difficulty: 'intermediate',
      readTime: 9,
      content:
        '<h2>Refund scams</h2><p>No one needs your UPI PIN to send you money.</p><ul><li>Decline unknown collect requests</li><li>Never share PIN</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=bdXJmJpSPSg',
      tags: ['upi', 'pin', 'collect-request'],
      language: 'en'
    },
    {
      title: 'Identity Theft: Protect your data',
      description: 'Limit data exposure and respond quickly.',
      category: 'identity-theft',
      difficulty: 'advanced',
      readTime: 10,
      content:
        '<h2>Reduce exposure</h2><p>Share minimum data; lock down SIM and bank alerts.</p><ul><li>Monitor accounts</li><li>Report fast</li></ul>',
      videoUrl: 'https://www.youtube.com/watch?v=tR5bYtq5m9c',
      tags: ['kyc', 'sim-swap'],
      language: 'en'
    }
  ];

  // add a few Hindi/Kannada modules for i18n demo
  modules.push(
    {
      title: 'फ़िशिंग पहचानें',
      description: 'ऑनलाइन फ़िशिंग के संकेत और बचाव के तरीके।',
      category: 'phishing',
      difficulty: 'beginner',
      readTime: 6,
      content: '<h2>फ़िशिंग क्या है?</h2><p>लिंक और OTP से सावधान रहें।</p>',
      videoUrl: 'https://www.youtube.com/watch?v=XBkzBrXlle0',
      tags: ['otp', 'लिंक'],
      language: 'hi'
    },
    {
      title: 'ಫಿಶಿಂಗ್ ಗುರುತಿಸುವುದು',
      description: 'ಫಿಶಿಂಗ್‌ದ ಲಕ್ಷಣಗಳು ಮತ್ತು ಸುರಕ್ಷತಾ ಕ್ರಮಗಳು.',
      category: 'phishing',
      difficulty: 'beginner',
      readTime: 6,
      content: '<h2>ಫಿಶಿಂಗ್ ಎಂದರೆ ಏನು?</h2><p>ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.</p>',
      videoUrl: 'https://www.youtube.com/watch?v=XBkzBrXlle0',
      tags: ['otp', 'ಲಿಂಕ್'],
      language: 'kn'
    }
  );

  while (modules.length < 10) {
    const i = modules.length + 1;
    modules.push({
      title: `Cyber Safety Micro-Lesson ${i}`,
      description: 'Quick practical tip you can apply today.',
      category: ['phishing', 'password', 'browsing'][i % 3],
      difficulty: ['beginner', 'intermediate', 'advanced'][i % 3],
      readTime: 4 + (i % 5),
      content: `<h2>Micro lesson</h2><p>Actionable step #${i}: verify before you trust.</p>`,
      videoUrl: 'https://www.youtube.com/watch?v=HxySrSbSY7o',
      tags: ['quick', 'check'],
      language: 'en'
    });
  }

  await LearningModule.insertMany(modules);

  console.log('[seed] creating scam examples...');
  const scams = [];
  const platforms = ['whatsapp', 'email', 'sms', 'phone-call', 'website', 'social-media'];
  const types = ['lottery', 'phishing', 'otp-fraud', 'job-scam', 'romance-scam', 'investment-scam', 'impersonation'];

  for (let i = 0; i < 15; i++) {
    scams.push({
      title: `Scam Example #${i + 1}`,
      type: types[i % types.length],
      platform: platforms[i % platforms.length],
      exampleText: `Message: "Congrats! You've won. Click this link to claim: http://examp1e-win.${i}.com"`,
      redFlags: ['Urgency', 'Unknown sender', 'Suspicious link'],
      howToIdentify: ['Check URL carefully', 'Don’t share OTP', 'Verify via official channels'],
      whatToDo: ['Do not click', 'Block and report', 'Warn friends/family'],
      isFeatured: i === 0,
      approvedBy: admin._id,
      status: 'approved',
      language: 'en',
      createdAt: daysFromNow(-i)
    });
  }
  await ScamExample.insertMany(scams);

  console.log('[seed] creating tips...');
  const tips = [];
  for (let i = 0; i < 20; i++) {
    tips.push({
      text: `Tip #${i + 1}: Never share OTP or UPI PIN with anyone.`,
      category: ['otp', 'upi', 'browsing', 'password'][i % 4],
      language: i % 10 === 0 ? 'hi' : i % 15 === 0 ? 'kn' : 'en',
      isActive: true,
      scheduledDate: daysFromNow(i - 2)
    });
  }
  await Tip.insertMany(tips);

  console.log('[seed] creating alerts...');
  await Alert.insertMany([
    {
      title: 'UPI “Refund” scam trending',
      message: 'Scammers ask you to “accept money” but it is a collect request. Decline unknown collect requests.',
      severity: 'warning',
      language: 'en',
      isActive: true
    },
    {
      title: 'Critical: Fake bank support numbers',
      message: 'Only use bank support numbers from official apps or websites. Do not trust search ads.',
      severity: 'critical',
      language: 'en',
      isActive: true
    }
  ]);

  console.log('[seed] done');
  console.log(`[seed] admin login: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error('[seed] failed:', err);
  process.exit(1);
});

