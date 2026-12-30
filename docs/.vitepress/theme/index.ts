import DefaultTheme from 'vitepress/theme';
import ModuleRow from './ModuleRow.vue';
import Layout from './Layout.vue';
import MotionSwitch from './MotionSwitch.vue';
import './custom.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ModuleRow', ModuleRow);
    app.component('MotionSwitch', MotionSwitch);
  }
};
