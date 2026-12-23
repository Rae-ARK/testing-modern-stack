import { createApp, createSSRApp } from 'vue'
import Report from './Report.vue'

const mount = document.querySelector('#app')
const app = mount.firstElementChild ? createSSRApp(Report) : createApp(Report)
app.mount(mount)
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
