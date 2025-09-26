<template>
  <button class="my-button" :class="[type, size]" @click="$emit('click')">
    <slot></slot>
  </button>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'danger'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  }
})

defineEmits(['click'])
</script>

<style scoped>
.my-button {
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
}

.primary {
  background-color: #409eff;
  color: white;
}

.secondary {
  background-color: #67c23a;
  color: white;
}

.danger {
  background-color: #f56c6c;
  color: white;
}

.small {
  padding: 8px 12px;
  font-size: 12px;
}

.medium {
  padding: 12px 16px;
  font-size: 14px;
}

.large {
  padding: 16px 20px;
  font-size: 16px;
}

.my-button:hover {
  opacity: 0.8;
}
</style>