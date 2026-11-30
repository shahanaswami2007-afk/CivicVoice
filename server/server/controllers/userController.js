import User from '../models/User.js'

// Create user
export const createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
}

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (error) {
    next(error)
  }
}

// Get one user
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Update user
export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Delete user
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)

    if (!user) {
      res.status(404)
      throw new Error('User not found')
    }

    res.json({ message: 'User deleted successfully' })
  } catch (error) {
    next(error)
  }
}
