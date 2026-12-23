import scenes from './scenes.js';
import { plan } from './plan.js';
import base from './base.css?raw';
import app from './app.css?raw';
import grupo from './app-grupo.html?raw';
import home from './app-home.html?raw';
import modal from './app-modal.html?raw';
import pago from './app-pago.html?raw';
import branca from './logo-branca.html?raw';
import pecas from './logo-pecas.html?raw';

export default {
  shape: 'balao', scenes, plan, css: base,
  modules: { 'app.css': app, 'app-grupo.html': grupo, 'app-home.html': home, 'app-modal.html': modal, 'app-pago.html': pago, 'logo-branca.html': branca, 'logo-pecas.html': pecas }
};
