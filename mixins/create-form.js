export const inputStore = Object.freeze({
  inputs: [
  { id: 1, rule: {maxLength: 255, minLength: 0}, title: 'Дата создания', placeholder: '28-06-1993', key: 'date', type: 'text' },
  { id: 2, rule: {maxLength: 14, minLength: 0, pattern: /^\d+$/}, title: 'Название статьи', key: 'title', placeholder: 'Введите текст', type: 'text' },
  { id: 3, rule: {maxLength: 12, minLength: 0, pattern: /^\d+$/ }, title: 'Краткое описание', placeholder: 'Введите текст', key: 'description', type: 'text' },
  { id: 4, rule: {maxLength: 255, minLength: 0}, title: 'Адрес статьи', key: 'slug', placeholder: 'Введите текст', type: 'text'},
  { id: 5, rule: {maxLength: 9, minLength: 0, pattern: /^\d+$/}, title: 'Загрузка обложки', placeholder: 'Введите данные', key: 'image', type: 'file' },

],





})


