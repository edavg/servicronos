import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import { router } from "./router";
import { DataLoaderPlugin } from "vue-router/experimental";
import { createPinia } from "pinia";
import { PiniaColada } from "@pinia/colada";

createApp(App)
  .use(createPinia())
  .use(PiniaColada)
  .use(DataLoaderPlugin, { router })
  .use(router)
  .mount("#app");
