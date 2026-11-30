import Task from '../models/Task.js'

// Create task
export const createTask = async (req, res, next) => {
  try {
    const task = await Task.create(req.body)
    res.status(201).json(task)
  } catch (error) {
    next(error)
  }
}

// Get all tasks
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find()
    res.json(tasks)
  } catch (error) {
    next(error)
  }
}

// Get one task
export const getTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id)

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json(task)
  } catch (error) {
    next(error)
  }
}

// Update task
export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    })

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json(task)
  } catch (error) {
    next(error)
  }
}

// Delete task
export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id)

    if (!task) {
      res.status(404)
      throw new Error('Task not found')
    }

    res.json({ message: 'Task deleted successfully' })
  } catch (error) {
    next(error)
  }
}
