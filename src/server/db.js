// db.js
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to database (creates it if not exists)
const db = new sqlite3.Database(path.resolve(__dirname, 'data.sqlite'), (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
  }
});

// Create users table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    avatar TEXT,          -- Image path or URL
    score INTEGER DEFAULT 0,
    role TEXT DEFAULT 'user',
    language TEXT DEFAULT 'en',
    theme TEXT DEFAULT 'light'
  )
`, (err) => {
  if (err) {
    console.error('Error creating users table:', err.message);
  } else {
    console.log('Users table ready.');
    console.log("current theme is " + db.get('SELECT theme FROM users WHERE id = 1', (err, row) => {
      if (err) {
        console.error('Error fetching theme:', err.message);
      } else {
        console.log('Current theme:', row ? row.theme : 'light');
      }
    }));
    // Add language column to existing users table if it doesn't exist
    db.run(`ALTER TABLE users ADD COLUMN language TEXT DEFAULT 'en'`, (alterErr) => {
      if (alterErr && !alterErr.message.includes('duplicate column name')) {
        console.error('Error adding language column:', alterErr.message);
      }
    });
  }
});

// Create blacklisted tokens table for logout functionality
db.run(`
  CREATE TABLE IF NOT EXISTS blacklisted_tokens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    token TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) {
    console.error('Error creating blacklisted_tokens table:', err.message);
  } else {
    console.log('Blacklisted tokens table ready.');
  }
});

// Create quiz_scores table to track individual quiz performance
db.run(`
  CREATE TABLE IF NOT EXISTS quiz_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    quiz_type TEXT NOT NULL,
    score INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    answers TEXT,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    UNIQUE(user_id, quiz_type)
  )
`, (err) => {
  if (err) {
    console.error('Error creating quiz_scores table:', err.message);
  } else {
    console.log('Quiz scores table ready.');
  }
});

// Create badges table to define available badges
db.run(`
  CREATE TABLE IF NOT EXISTS badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    description TEXT NOT NULL,
    image_path TEXT NOT NULL,
    quiz_type TEXT,
    requirement_type TEXT NOT NULL DEFAULT 'perfect_score',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) {
    console.error('Error creating badges table:', err.message);
  } else {
    console.log('Badges table ready.');
    // Insert default badges
    insertDefaultBadges();
  }
});

// Create user_badges table to track which users have earned which badges
db.run(`
  CREATE TABLE IF NOT EXISTS user_badges (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    badge_id INTEGER NOT NULL,
    earned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (badge_id) REFERENCES badges (id) ON DELETE CASCADE,
    UNIQUE(user_id, badge_id)
  )
`, (err) => {
  if (err) {
    console.error('Error creating user_badges table:', err.message);
  } else {
    console.log('User badges table ready.');
  }
});

// Function to generate default avatar based on email
const generateDefaultAvatar = (email) => {
  return `default:${email.charAt(0).toUpperCase()}`;
};

// Function to create default admin account
const createDefaultAdmin = async () => {
  const adminEmail = 'admin@mail.com';
  const adminPassword = 'admin123'; // Change this in production!
  const adminUsername = 'admin';

  try {
    // Check if admin already exists
    db.get('SELECT * FROM users WHERE email = ?', [adminEmail], async (err, user) => {
      if (err) {
        console.error('Error checking for admin user:', err.message);
        return;
      }

      if (!user) {
        // Create admin user with default avatar
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        const defaultAvatar = generateDefaultAvatar(adminEmail);
        
        db.run(
          'INSERT INTO users (username, email, password, role, avatar) VALUES (?, ?, ?, ?, ?)',
          [adminUsername, adminEmail, hashedPassword, 'admin', defaultAvatar],
          function (err) {
            if (err) {
              console.error('Error creating admin user:', err.message);
            } else {
              console.log('Default admin account created!');
              console.log(`Email: ${adminEmail}`);
              console.log(`Password: ${adminPassword}`);
              console.log(`Role: admin`);
              console.log('Please change the admin password after first login!');
            }
          }
        );
      } else {
        console.log('Admin account already exists.');
        // Ensure the existing user has admin role and default avatar if none exists
        const updates = [];
        const values = [];
        
        if (user.role !== 'admin') {
          updates.push('role = ?');
          values.push('admin');
        }
        
        if (!user.avatar) {
          updates.push('avatar = ?');
          values.push(generateDefaultAvatar(adminEmail));
        }
        
        if (updates.length > 0) {
          values.push(adminEmail);
          db.run(`UPDATE users SET ${updates.join(', ')} WHERE email = ?`, values, function(err) {
            if (err) {
              console.error('Error updating admin:', err.message);
            } else {
              console.log('✅ Updated existing admin account!');
            }
          });
        }
      }
    });
  } catch (error) {
    console.error('Error in createDefaultAdmin:', error);
  }
};

// Function to insert default badges
const insertDefaultBadges = () => {
  const defaultBadges = [
    {
      name: 'phishing_master',
      display_name: 'Phishing Master',
      description: 'Achieved perfect score on the Phishing quiz',
      image_path: '/assets/phishingIcon.png',
      quiz_type: 'Phishing Quiz'
    },
    {
      name: 'password_master',
      display_name: 'Password Master',
      description: 'Achieved perfect score on the Password Security quiz',
      image_path: '/assets/passwordIcon.png',
      quiz_type: 'Password Security Quiz'
    },
    {
      name: 'malware_master',
      display_name: 'Malware Master',
      description: 'Achieved perfect score on the Malware quiz',
      image_path: '/assets/malwareIcon.png',
      quiz_type: 'Malware Quiz'
    },
    {
      name: 'physical_master',
      display_name: 'Physical Security Master',
      description: 'Achieved perfect score on the Physical Security quiz',
      image_path: '/assets/wireIcon.png',
      quiz_type: 'Physical Security Quiz'
    }
  ];

  defaultBadges.forEach(badge => {
    db.run(
      `INSERT OR IGNORE INTO badges (name, display_name, description, image_path, quiz_type) 
       VALUES (?, ?, ?, ?, ?)`,
      [badge.name, badge.display_name, badge.description, badge.image_path, badge.quiz_type],
      function(err) {
        if (err) {
          console.error(`Error inserting badge ${badge.name}:`, err.message);
        }
      }
    );
  });
};

// Function to migrate existing users to have default avatars
const migrateExistingUsers = () => {
  db.all('SELECT id, email, avatar FROM users WHERE avatar IS NULL OR avatar = ""', [], (err, users) => {
    if (err) {
      console.error('Error querying users for migration:', err.message);
      return;
    }

    if (users.length > 0) {
      console.log(`Migrating ${users.length} users to have default avatars...`);
      
      users.forEach(user => {
        const defaultAvatar = generateDefaultAvatar(user.email);
        db.run('UPDATE users SET avatar = ? WHERE id = ?', [defaultAvatar, user.id], (updateErr) => {
          if (updateErr) {
            console.error(`Error updating user ${user.id} avatar:`, updateErr.message);
          }
        });
      });
      
      console.log('✅ User avatar migration completed!');
    }
  });
};

// Create admin account after tables are ready
setTimeout(createDefaultAdmin, 1000);

// Migrate existing users after admin creation
setTimeout(migrateExistingUsers, 2000);

export { generateDefaultAvatar };
export default db;