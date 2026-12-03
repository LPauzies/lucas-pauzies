import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { getChapterFromHash, syncDynamicSeo } from './data/portfolio';

syncDynamicSeo(undefined, getChapterFromHash(window.location.hash));
createApp(App).mount('#app');