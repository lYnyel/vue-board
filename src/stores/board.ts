import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db, auth } from '../firebase'
import {
  collection,
  onSnapshot,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore'
import type { Task, Column } from '@/types'

export const useBoardStore = defineStore('board', () => {
  const columns = ref<Column[]>([
    { id: 'todo', title: 'Нужно сделать', tasks: [] },
    { id: 'in-progress', title: 'В работе', tasks: [] },
    { id: 'done', title: 'Готово', tasks: [] },
  ])

  let unsubscribe: any = null

  //Слушаем изменения
  const fetchTasks = (userId: string) => {
    if (unsubscribe) unsubscribe()
    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
    )

    unsubscribe = onSnapshot(q, (snapshot) => {
      columns.value.forEach((col) => (col.tasks = []))

      snapshot.forEach((doc) => {
        const task = { id: doc.id, ...doc.data() } as Task
        const column = columns.value.find((col) => col.id === task.status)
        if (column) column.tasks.push(task)
      })
    })
  }

  const updateTask = async (taskId: string, updates: Partial<Task>) => {
    try {
      const taskRef = doc(db, 'tasks', taskId)
      await updateDoc(taskRef, updates)
    } catch (error) {
      console.error('error', error)
    }
  }

  // Добавление задачи в Firebase
  const addTask = async (columnId: string, payload: { title: string; dueDate: string }) => {
    const user = auth.currentUser
    if (!user) return

    await addDoc(collection(db, 'tasks'), {
      title: payload.title,
      dueDate: payload.dueDate,
      description: '',
      status: columnId,
      priority: 'medium',
      createdAt: Date.now(),
      userId: user.uid,
    })
  }
  const clearTasks = () => {
    if (unsubscribe) unsubscribe()
    columns.value.forEach((col) => (col.tasks = []))
  }
  // Удаление задач
  const deleteTask = async (taskId: string) => {
    try {
      const taskRef = doc(db, 'tasks', taskId)
      await deleteDoc(taskRef)
    } catch (error) {
      console.error('Ошибка при удалении задачи:', error)
    }
  }

  const moveTask = async (taskId: string, newStatus: string) => {
    const taskRef = doc(db, 'tasks', taskId)
    await updateDoc(taskRef, { status: newStatus })
  }

  return { columns, addTask, moveTask, fetchTasks, deleteTask, updateTask, clearTasks }
})
