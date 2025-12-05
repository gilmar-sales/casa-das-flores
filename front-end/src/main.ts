import { createApp } from 'vue';
import { Quasar, Notify, Dialog, Loading, LocalStorage } from 'quasar';
import { createPinia } from 'pinia';

// Import icon libraries
import '@quasar/extras/material-icons/material-icons.css';
import '@quasar/extras/fontawesome-v6/fontawesome-v6.css';

// Import Quasar css
import 'quasar/dist/quasar.css';

// Import your custom css
import './css/app.scss';

import App from './App.vue';
import router from './router';
import { setupAuth } from './boot/auth';

const app = createApp(App);
const pinia = createPinia();

app.use(Quasar, {
  plugins: {
    Notify,
    Dialog,
    Loading,
    LocalStorage
  },
  config: {
    notify: {
      position: 'top-right',
      timeout: 2500,
      textColor: 'white',
      actions: [{ icon: 'close', color: 'white' }]
    }
  }
});

app.use(pinia);
app.use(router);

// Setup auth guard
setupAuth(router);

app.mount('#q-app');
