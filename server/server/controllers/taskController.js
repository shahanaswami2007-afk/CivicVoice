import mongoose from 'mongoose'
import Task from '../models/Task.js'
import { cleanText } from '../utils/sanitize.js'

const fields = ['title', 'category', 'location', 'description', 'status']
function cleanTask(body) {
  const data = {}
  fields.forEach((field) => {
    if (body[field] !== undefined) data[field] = cleanText(body[field])
  })
  return data
}
function validId(id) {
  return mongoose.Types.ObjectId.isValid(id)
}

export const createTask = async (req, res, next) => {
  try {
    const data = cleanTask(req.body)
    const task = await Task.create(data)
    res.status(201).json(task)
  } catch (error) { next(error) }
}

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) { next(error) }
}

export const getTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID' })
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (error) { next(error) }
}

export const updateTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID' })
    const task = await Task.findByIdAndUpdate(req.params.id, cleanTask(req.body), {
      new: true, runValidators: true
    })
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json(task)
  } catch (error) { next(error) }
}

export const deleteTask = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: 'Invalid task ID' })
    const task = await Task.findByIdAndDelete(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' })
    res.json({ message: 'Task deleted successfully' })
  } catch (error) { next(error) }
}
