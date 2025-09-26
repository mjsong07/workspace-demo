<template>
  <div id="app">
    <h1>My Vue App with Custom Components</h1>
    <MyButton type="primary" size="large" @click="handleClick">
      Primary Button
    </MyButton>
    <MyButton type="secondary" size="medium">
      Secondary Button
    </MyButton>
    <MyButton type="danger" size="small">
      Danger Button
    </MyButton>
  </div>
</template>

<script setup>
import { MyButton } from '@my-workspace/ui-components'

const handleClick = () => {
  console.log('Button clicked!')
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  padding: 20px;
}

.my-button {
  margin: 10px;
}
</style>