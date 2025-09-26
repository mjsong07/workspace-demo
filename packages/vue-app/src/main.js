import { createApp } from 'vue'
import App from './App.vue'
import MyUIComponents from '@my-workspace/ui-components' 
import   '@my-workspace/ui-components/dist/style.css' 
const app = createApp(App)
app.use(MyUIComponents)
app.mount('#app')