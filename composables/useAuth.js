// composables/useAuth.js
// Note: In a real application, you would use API routes instead of direct server imports
// For now, we'll use a mock implementation

import { usePlayerActivity, ACTIVITY_TYPES } from './usePlayerActivity'

// Mock user database for client-side
const mockUsers = ref([])

// Mock database functions
const mockUserDB = {
  async findUser(identifier) {
    return mockUsers.value.find(user => 
      user.username === identifier || user.email === identifier
    )
  },

  async createUser(username, email, password) {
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
    const newUser = {
      id: Date.now().toString(),
      username,
      email,
      password, // In real app, this would be hashed
      createdAt: new Date().toISOString(),
      lastLogin: null,
              playerData: {
          name: username,
          level: 1,
          realm: 'Luyện Khí Nhất Trọng',
          exp: 0,
          expToNextLevel: 100,
          reincarnationRealm: 0, // Phàm cảnh
          avatar: 'https://i.pinimg.com/736x/a7/6a/5a/a76a5a3a3a830f3687af369796e6a143.jpg',
          gold: 1000,
          health: 100,
          maxHealth: 100,
          spirit: 50,
          maxSpirit: 50,
          inventory: [
            { id: 'iron_sword', name: 'Kiếm Sắt', icon: '⚔️', category: 'weapons' },
            { id: 'healing_pill', name: 'Đan Hồi Máu', icon: '💊', category: 'pills' }
          ],
          stats: {
            strength: 10,
            defense: 8,
            speed: 12,
            intelligence: 15,
            cultivationBonus: 0.1,
            spiritStoneBonus: 0.05,
            dropBoost: 0.03
          }
        }
    }
    
    mockUsers.value.push(newUser)
    return newUser
  },

  async verifyPassword(user, password) {
    // In real app, this would use bcrypt
    return user.password === password
  },

  async updateLastLogin(id) {
    const user = mockUsers.value.find(u => u.id === id)
    if (user) {
      user.lastLogin = new Date().toISOString()
    }
  },

  async updatePlayerData(id, playerData) {
    const user = mockUsers.value.find(u => u.id === id)
    if (user) {
      user.playerData = { ...user.playerData, ...playerData }
      return user
    }
    throw new Error('Không tìm thấy người dùng')
  }
}

export const useAuth = () => {
  const user = useState('auth.user', () => null)
  const isAuthenticated = computed(() => !!user.value)
  const isLoading = ref(false)

  // Login function
  const login = async (identifier, password) => {
    try {
      isLoading.value = true
      
      // Find user by username or email
      const foundUser = await mockUserDB.findUser(identifier)
      if (!foundUser) {
        throw new Error('Tên đăng nhập hoặc email không tồn tại')
      }

      // Verify password
      const isValidPassword = await mockUserDB.verifyPassword(foundUser, password)
      if (!isValidPassword) {
        throw new Error('Mật khẩu không chính xác')
      }

      // Update last login
      await mockUserDB.updateLastLogin(foundUser.id)

      // Set user data (without password)
      const { password: _, ...userData } = foundUser
      user.value = userData

      // Initialize player state
      const playerState = useState('player')
      playerState.value = { ...userData.playerData }

      // Save to localStorage for persistence
      if (process.client) {
        localStorage.setItem('tu-tien-user', JSON.stringify(userData))
      }

      // Log login activity
      const { logActivity } = usePlayerActivity()
      logActivity(ACTIVITY_TYPES.LOGIN, {
        identifier: identifier,
        username: userData.username,
        playerLevel: userData.playerData.level,
        playerRealm: userData.playerData.realm
      })

      return { success: true, user: userData }
    } catch (error) {
      console.error('Login error:', error)
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  // Register function
  const register = async (username, email, password, confirmPassword) => {
    try {
      isLoading.value = true

      // Validation
      if (!username || !email || !password) {
        throw new Error('Vui lòng điền đầy đủ thông tin')
      }

      if (password !== confirmPassword) {
        throw new Error('Mật khẩu xác nhận không khớp')
      }

      if (password.length < 6) {
        throw new Error('Mật khẩu phải có ít nhất 6 ký tự')
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Email không hợp lệ')
      }

      if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        throw new Error('Tên đăng nhập chỉ được chứa chữ cái, số và dấu gạch dưới (3-20 ký tự)')
      }

      // Create user
      const newUser = await mockUserDB.createUser(username, email, password)

      // Set user data (without password)
      const { password: _, ...userData } = newUser
      user.value = userData

      // Initialize player state
      const playerState = useState('player')
      playerState.value = { ...userData.playerData }

      // Save to localStorage
      if (process.client) {
        localStorage.setItem('tu-tien-user', JSON.stringify(userData))
      }

      // Log registration activity
      const { logActivity } = usePlayerActivity()
      logActivity(ACTIVITY_TYPES.LOGIN, {
        action: 'registration',
        username: userData.username,
        email: userData.email,
        playerLevel: userData.playerData.level,
        playerRealm: userData.playerData.realm
      })

      return { success: true, user: userData }
    } catch (error) {
      console.error('Register error:', error)
      return { success: false, error: error.message }
    } finally {
      isLoading.value = false
    }
  }

  // Logout function
  const logout = () => {
    // Log logout activity before clearing data
    const { logActivity } = usePlayerActivity()
    logActivity(ACTIVITY_TYPES.LOGOUT, {
      username: user.value?.username,
      playerLevel: user.value?.playerData?.level,
      playerRealm: user.value?.playerData?.realm
    })
    
    user.value = null
    if (process.client) {
      localStorage.removeItem('tu-tien-user')
      localStorage.removeItem('tu-tien-player')
    }
  }

  // Initialize auth from localStorage
  const initAuth = () => {
    if (process.client) {
      const savedUser = localStorage.getItem('tu-tien-user')
      if (savedUser) {
        try {
          const userData = JSON.parse(savedUser)
          user.value = userData
          
          // Initialize player state
          const playerState = useState('player')
          playerState.value = { ...userData.playerData }
          
          // Add user to mock database if not exists
          const existingUser = mockUsers.value.find(u => u.id === userData.id)
          if (!existingUser) {
            mockUsers.value.push({
              ...userData,
              password: 'saved_user' // Placeholder password
            })
          }
        } catch (error) {
          console.error('Error parsing saved user:', error)
          localStorage.removeItem('tu-tien-user')
        }
      }
    }
  }

  // Update player data
  const updatePlayerData = async (playerData) => {
    if (!user.value) return

    try {
      const updatedUser = await mockUserDB.updatePlayerData(user.value.id, playerData)
      const { password: _, ...userData } = updatedUser
      user.value = userData

      // Update localStorage
      if (process.client) {
        localStorage.setItem('tu-tien-user', JSON.stringify(userData))
      }

      return { success: true }
    } catch (error) {
      console.error('Update player data error:', error)
      return { success: false, error: error.message }
    }
  }

  // Get current player data
  const getPlayerData = () => {
    return user.value?.playerData || null
  }

  // Initialize player state
  const initPlayerState = () => {
    const playerData = getPlayerData()
    if (playerData) {
      const playerState = useState('player')
      playerState.value = { ...playerData }
      console.log('Player state initialized:', playerData)
    } else {
      console.log('No player data found')
    }
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isLoading: readonly(isLoading),
    login,
    register,
    logout,
    initAuth,
    updatePlayerData,
    getPlayerData,
    initPlayerState
  }
}
