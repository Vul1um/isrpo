/* ─────────────────────────────────────────────────────────────────────────────
   Практическое занятие №27 · Node.js + Express · Users REST API
   Joi-валидация · morgan-логирование · Bearer-middleware · Swagger · ошибки

   Запуск:  npm install  →  npm start
   Приложение: http://localhost:3000/     Swagger UI: http://localhost:3000/api-docs
   Токен: Authorization: Bearer study-token-2026   (или env AUTH_TOKEN)
   ───────────────────────────────────────────────────────────────────────────── */
'use strict';

const express = require('express');
const Joi = require('joi');
const morgan = require('morgan');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const PORT = process.env.PORT || 3000;
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'study-token-2026';

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '100kb' }));
app.use(express.static(__dirname));

/* ── хранилище в памяти ───────────────────────────────────────────────────── */
let users = [
  { id: 1, name: 'Анна Соколова', email: 'anna@sprintlab.dev', role: 'admin', age: 29, createdAt: '2026-11-20T09:00:00.000Z', updatedAt: null },
  { id: 2, name: 'Дмитрий Орлов', email: 'dmitry@sprintlab.dev', role: 'editor', age: 34, createdAt: '2026-11-22T11:30:00.000Z', updatedAt: null },
  { id: 3, name: 'Мария Ковалёва', email: 'maria@sprintlab.dev', role: 'editor', age: 26, createdAt: '2026-11-25T14:10:00.000Z', updatedAt: null },
  { id: 4, name: 'Игорь Савельев', email: 'igor@sprintlab.dev', role: 'viewer', age: 41, createdAt: '2026-11-28T08:45:00.000Z', updatedAt: null },
  { id: 5, name: 'Ольга Лебедева', email: 'olga@sprintlab.dev', role: 'viewer', createdAt: '2026-12-02T16:20:00.000Z', updatedAt: null },
  { id: 6, name: 'Тимур Гареев', email: 'timur@sprintlab.dev', role: 'viewer', age: 22, createdAt: '2026-12-05T10:05:00.000Z', updatedAt: null },
];
let nextId = 7;

/* ── Joi-схема ────────────────────────────────────────────────────────────── */
const userSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).required().messages({
    'string.base': 'Имя должно быть строкой',
    'string.empty': 'Введите имя',
    'string.min': 'Минимум 2 символа',
    'string.max': 'Максимум 50 символов',
    'any.required': 'Введите имя',
  }),
  email: Joi.string().trim().lowercase().email({ tlds: false }).pattern(/\.[^\s@]{2,}$/).required().messages({
    'string.empty': 'Введите email',
    'string.email': 'Некорректный email',
    'string.pattern.base': 'Некорректный email',
    'any.required': 'Введите email',
  }),
  role: Joi.string().valid('admin', 'editor', 'viewer').required().messages({
    'any.only': 'Роль: admin / editor / viewer',
    'any.required': 'Роль: admin / editor / viewer',
  }),
  age: Joi.number().integer().min(16).max(100).optional().messages({
    'number.base': 'Возраст: целое число 16–100',
    'number.integer': 'Возраст: целое число 16–100',
    'number.min': 'Возраст: целое число 16–100',
    'number.max': 'Возраст: целое число 16–100',
  }),
});

function validateBody(req, res, next) {
  const { error, value } = userSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
  if (error) {
    return res.status(422).json({
      error: 'Validation Failed',
      details: error.details.map((d) => ({ path: d.path.join('.'), message: d.message })),
    });
  }
  req.valid = value;
  next();
}

/* ── middleware аутентификации ────────────────────────────────────────────── */
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer '))
    return res.status(401).json({ error: 'Unauthorized', message: 'Заголовок Authorization отсутствует' });
  if (header.slice(7) !== AUTH_TOKEN)
    return res.status(401).json({ error: 'Unauthorized', message: 'Неверный Bearer-токен' });
  next();
}

const byId = (id) => users.find((u) => u.id === id);
const emailTaken = (email, exceptId) => users.some((u) => u.email === email && u.id !== exceptId);
function readId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(404).json({ error: 'Not Found', message: 'Пользователь не найден' });
    return null;
  }
  return id;
}

/* ── REST endpoints ───────────────────────────────────────────────────────── */
app.get('/health', (req, res) => res.json({ ok: true, service: 'sprintlab-users', mode: 'express' }));

app.get('/users', (req, res) => res.json(users));

app.get('/users/:id', (req, res) => {
  const id = readId(req, res); if (id == null) return;
  const user = byId(id);
  if (!user) return res.status(404).json({ error: 'Not Found', message: 'Пользователь не найден' });
  res.json(user);
});

app.post('/users', requireAuth, validateBody, (req, res) => {
  if (emailTaken(req.valid.email))
    return res.status(409).json({ error: 'Conflict', message: 'Пользователь с таким email уже существует' });
  const user = { id: nextId++, ...req.valid, createdAt: new Date().toISOString(), updatedAt: null };
  users.push(user);
  res.status(201).json(user);
});

app.put('/users/:id', requireAuth, validateBody, (req, res) => {
  const id = readId(req, res); if (id == null) return;
  const user = byId(id);
  if (!user) return res.status(404).json({ error: 'Not Found', message: 'Пользователь не найден' });
  if (emailTaken(req.valid.email, id))
    return res.status(409).json({ error: 'Conflict', message: 'Email занят другим пользователем' });
  const { name, email, role, age } = req.valid;
  Object.assign(user, { name, email, role, updatedAt: new Date().toISOString() });
  if (age != null) user.age = age; else delete user.age;
  res.json(user);
});

app.delete('/users/:id', requireAuth, (req, res) => {
  const id = readId(req, res); if (id == null) return;
  if (!byId(id)) return res.status(404).json({ error: 'Not Found', message: 'Пользователь не найден' });
  users = users.filter((u) => u.id !== id);
  res.status(204).end();
});

/* ── Swagger / OpenAPI ────────────────────────────────────────────────────── */
const errRes = (description, message) => ({
  description,
  content: { 'application/json': { schema: { $ref: '#/components/schemas/Error' }, example: { error: description, message } } },
});
const validationRes = {
  description: 'Validation Failed',
  content: {
    'application/json': {
      schema: { $ref: '#/components/schemas/ValidationError' },
      example: { error: 'Validation Failed', details: [{ path: 'email', message: 'Некорректный email' }] },
    },
  },
};
const userExample = users[0];
const inputExample = { name: 'Новый Пользователь', email: 'new@sprintlab.dev', role: 'editor', age: 24 };

const spec = {
  openapi: '3.0.3',
  info: {
    title: 'SprintLab Users API',
    version: '1.0.0',
    description:
      'REST API управления пользователями — практическое занятие №27. Node.js + Express, валидация Joi, ' +
      'логирование morgan, Bearer-аутентификация и централизованная обработка ошибок. ' +
      'Методы POST / PUT / DELETE требуют заголовок Authorization: Bearer study-token-2026.',
  },
  servers: [{ url: `http://localhost:${PORT}`, description: 'Локальный Express-сервер' }],
  tags: [{ name: 'Users', description: 'CRUD-операции над пользователями' }],
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', description: 'Демо-токен: study-token-2026' } },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'integer', description: 'Уникальный идентификатор' },
          name: { type: 'string', minLength: 2, maxLength: 50, description: 'Имя пользователя' },
          email: { type: 'string', format: 'email', description: 'Уникальный email' },
          role: { type: 'string', enum: ['admin', 'editor', 'viewer'], description: 'Роль' },
          age: { type: 'integer', minimum: 16, maximum: 100, nullable: true, description: 'Возраст (опционально)' },
          createdAt: { type: 'string', format: 'date-time', description: 'Дата создания' },
          updatedAt: { type: 'string', format: 'date-time', nullable: true, description: 'Дата обновления' },
        },
      },
      UserInput: {
        type: 'object',
        required: ['name', 'email', 'role'],
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 50, description: 'Имя, 2–50 символов' },
          email: { type: 'string', format: 'email', description: 'Корректный уникальный email' },
          role: { type: 'string', enum: ['admin', 'editor', 'viewer'], description: 'Одна из ролей' },
          age: { type: 'integer', minimum: 16, maximum: 100, description: 'Целое 16–100, опционально' },
        },
      },
      Error: { type: 'object', properties: { error: { type: 'string' }, message: { type: 'string' } } },
      ValidationError: {
        type: 'object',
        properties: {
          error: { type: 'string' },
          details: { type: 'array', items: { type: 'object', properties: { path: { type: 'string' }, message: { type: 'string' } } } },
        },
      },
    },
  },
  paths: {
    '/users': {
      get: {
        tags: ['Users'], summary: 'Список пользователей', description: 'Публичный метод — токен не требуется.',
        responses: { 200: { description: 'OK', content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/User' } }, example: [userExample] } } } },
      },
      post: {
        tags: ['Users'], summary: 'Создать пользователя', security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' }, example: inputExample } } },
        responses: {
          201: { description: 'Created', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' }, example: { ...inputExample, id: 7, createdAt: '2026-12-12T10:00:00.000Z', updatedAt: null } } } },
          400: errRes('Bad Request', 'Некорректный JSON в теле запроса'),
          401: errRes('Unauthorized', 'Заголовок Authorization отсутствует'),
          409: errRes('Conflict', 'Пользователь с таким email уже существует'),
          422: validationRes,
        },
      },
    },
    '/users/{id}': {
      parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' }, description: 'ID пользователя', example: 1 }],
      get: {
        tags: ['Users'], summary: 'Пользователь по ID',
        responses: {
          200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' }, example: userExample } } },
          404: errRes('Not Found', 'Пользователь не найден'),
        },
      },
      put: {
        tags: ['Users'], summary: 'Обновить пользователя (полная замена)', security: [{ bearerAuth: [] }],
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/UserInput' }, example: { name: 'Анна Соколова', email: 'anna@sprintlab.dev', role: 'admin', age: 30 } } } },
        responses: {
          200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' }, example: { ...userExample, age: 30 } } } },
          400: errRes('Bad Request', 'Некорректный JSON в теле запроса'),
          401: errRes('Unauthorized', 'Неверный Bearer-токен'),
          404: errRes('Not Found', 'Пользователь не найден'),
          409: errRes('Conflict', 'Email занят другим пользователем'),
          422: validationRes,
        },
      },
      delete: {
        tags: ['Users'], summary: 'Удалить пользователя', security: [{ bearerAuth: [] }],
        responses: {
          204: { description: 'No Content — удалено' },
          401: errRes('Unauthorized', 'Заголовок Authorization отсутствует'),
          404: errRes('Not Found', 'Пользователь не найден'),
        },
      },
    },
  },
};

app.get('/openapi.json', (req, res) => res.json(spec));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec, { customSiteTitle: 'SprintLab Users API · Swagger' }));

/* ── 404 и централизованный обработчик ошибок ─────────────────────────────── */
app.use((req, res) => res.status(404).json({ error: 'Not Found', message: `Маршрут ${req.method} ${req.path} не найден` }));
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  if (err.type === 'entity.parse.failed' || err instanceof SyntaxError)
    return res.status(400).json({ error: 'Bad Request', message: 'Некорректный JSON в теле запроса' });
  if (err.type === 'entity.too.large')
    return res.status(413).json({ error: 'Payload Too Large', message: 'Тело запроса слишком большое' });
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error', message: err.message || 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log('\n  СпринтЛаб · практические №26 и №27');
  console.log(`  Приложение   http://localhost:${PORT}/`);
  console.log(`  Swagger UI   http://localhost:${PORT}/api-docs`);
  console.log(`  OpenAPI      http://localhost:${PORT}/openapi.json`);
  console.log(`  Bearer-токен ${AUTH_TOKEN}\n`);
});

module.exports = app;