import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { syncDynamicSeo } from './data/portfolio';

syncDynamicSeo();
createApp(App).mount('#app');