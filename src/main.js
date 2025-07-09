import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import JsonExcel from "vue-json-excel3";


import './other/interceptor'


window.$ = window.jQuery = require('jquery');
const app = createApp(App)

app.use(router)
app.component()
app.component("downloadExcel", JsonExcel);


app.mount('#app')


