// src/main.js

import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Assuming you have a router
import vuetify from './plugins/vuetify'; // Assuming you have a vuetify setup
import i18n from './plugins/i18n'; // <--- THIS IS CRUCIAL: Make sure you import your i18n instance

const app = createApp(App);

app.use(router);
app.use(vuetify);
app.use(i18n); // <--- THIS IS THE LINE THE ERROR IS REFERRING TO!

app.mount('#app');