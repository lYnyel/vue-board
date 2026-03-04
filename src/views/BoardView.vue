<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useBoardStore } from '../stores/board'
import TaskCard from '../components/TaskCard.vue'
import TaskForm from '../components/TaskForm.vue'
import draggableComponent from 'vuedraggable'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'

const boardStore = useBoardStore()
const activeColumnForNewTask = ref<string | null>(null)

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) boardStore.fetchTasks(user.uid)
    else boardStore.clearTasks()
  })
})

const handleMove = (evt: any, columnId: string) => {
  if (evt.added) boardStore.moveTask(evt.added.element.id, columnId)
}
</script>

<template>
  <div class="board">
    <div v-for="column in boardStore.columns" :key="column.id" class="column">
      <div class="column-header">
        <h3>{{ column.title }}</h3>
        <span class="count">{{ column.tasks.length }}</span>
      </div>

      <draggableComponent
        v-model="column.tasks"
        group="tasks"
        item-key="id"
        class="drag-area"
        @change="(evt:any) => handleMove(evt, column.id)"
        :animation="200"
      >
        <template #item="{ element }">
          <TaskCard :task="element" />
        </template>
      </draggableComponent>

      <TaskForm
        v-if="activeColumnForNewTask === column.id"
        @add="
          (title) => {
            boardStore.addTask(column.id, title)
            activeColumnForNewTask = null
          }
        "
        @close="activeColumnForNewTask = null"
      />
      <button v-else class="add-btn" @click="activeColumnForNewTask = column.id">
        + Добавить задачу
      </button>
    </div>
  </div>
</template>

<style scoped></style>
