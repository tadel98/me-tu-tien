// server/database/users.js
import { Low } from 'lowdb'
import { JSONFile } from 'lowdb/node'
import bcrypt from 'bcrypt'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Database file path
const file = join(__dirname, 'users.json')

// Initialize database
const adapter = new JSONFile(file)
const db = new Low(adapter, { users: [] })

// Initialize database with default data
await db.read()

// User schema
const createUser = (username, email, password) => {
  const hashedPassword = bcrypt.hashSync(password, 10)
  return {
    id: Date.now().toString(),
    username,
    email,
    password: hashedPassword,
    createdAt: new Date().toISOString(),
    lastLogin: null,
    playerData: {
      name: username,
      level: 1,
      realm: 'Luyện Khí Nhất Trọng',
      exp: 0,
      expToNextLevel: 100,
      avatar: 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg',
      inventory: [],
      stats: {
        cultivationBonus: 0.1,
        spiritStoneBonus: 0.05,
        dropBoost: 0.03
      }
    }
  }
}

// Database operations
export const userDB = {
  // Find user by username or email
  async findUser(identifier) {
    await db.read()
    return db.data.users.find(user => 
      user.username === identifier || user.email === identifier
    )
  },

  // Find user by ID
  async findUserById(id) {
    await db.read()
    return db.data.users.find(user => user.id === id)
  },

  // Create new user
  async createUser(username, email, password) {
    await db.read()
    
    // Check if user already exists
    const existingUser = await this.findUser(username)
    if (existingUser) {
      throw new Error('Tên đăng nhập đã tồn tại')
    }
    
    const existingEmail = await this.findUser(email)
    if (existingEmail) {
      throw new Error('Email đã được sử dụng')
    }

    // Create new user
    const newUser = createUser(username, email, password)
    db.data.users.push(newUser)
    await db.write()
    
    return newUser
  },

  // Update user data
  async updateUser(id, updateData) {
    await db.read()
    const userIndex = db.data.users.findIndex(user => user.id === id)
    
    if (userIndex === -1) {
      throw new Error('Không tìm thấy người dùng')
    }

    // Update user data
    db.data.users[userIndex] = {
      ...db.data.users[userIndex],
      ...updateData,
      id: db.data.users[userIndex].id // Preserve ID
    }
    
    await db.write()
    return db.data.users[userIndex]
  },

  // Update player data
  async updatePlayerData(id, playerData) {
    await db.read()
    const userIndex = db.data.users.findIndex(user => user.id === id)
    
    if (userIndex === -1) {
      throw new Error('Không tìm thấy người dùng')
    }

    db.data.users[userIndex].playerData = {
      ...db.data.users[userIndex].playerData,
      ...playerData
    }
    
    await db.write()
    return db.data.users[userIndex]
  },

  // Verify password
  async verifyPassword(user, password) {
    return bcrypt.compareSync(password, user.password)
  },

  // Update last login
  async updateLastLogin(id) {
    await this.updateUser(id, { lastLogin: new Date().toISOString() })
  },

  // Get all users (for admin purposes)
  async getAllUsers() {
    await db.read()
    return db.data.users.map(user => ({
      id: user.id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin,
      level: user.playerData.level
    }))
  }
}

export default userDB
