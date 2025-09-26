import MyButton from './MyButton.vue'

export { MyButton }

export default {
  install(app) {
    app.component('MyButton', MyButton)
  }
}