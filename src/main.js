import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './other/interceptor'
import CKEditor from '@ckeditor/ckeditor5-vue';



window.$ = window.jQuery = require('jquery');
const app = createApp(App)

app.use(router)
app.use(CKEditor)
app.component()
app.mount('#app')


