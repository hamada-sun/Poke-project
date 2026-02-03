import { fetchData } from './modules/alertHandle.js';

const form = document.getElementById('js-form');

if (form) {
    form.addEventListener('submit', fetchData);
}