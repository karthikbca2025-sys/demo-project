const bcrypt = require('bcryptjs');

// In-memory database (use real database in production)
const users = new Map();

class User {
  static async create(email, password, name) {
    if (users.has(email)) {
      throw new Error('User already exists');
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      email,
      name,
      password: hashedPassword,
      createdAt: new Date()
    };
    
    users.set(email, user);
    return { email, name };
  }

  static async findByEmail(email) {
    return users.get(email) || null;
  }

  static async authenticate(email, password) {
    const user = users.get(email);
    if (!user) {
      throw new Error('User not found');
    }
    
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      throw new Error('Invalid password');
    }
    
    return { email: user.email, name: user.name };
  }

  static getAllUsers() {
    return Array.from(users.values());
  }
}

module.exports = User;
