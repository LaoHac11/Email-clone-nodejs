'use strict';

const AuthService = require('./service/auth');
const Render = require('./render/index');
const OutboxService = require('./service/outbox');
const ComposerService = require('./service/compose');
const InboxService = require('./service/inbox');
const express = require('express');
const cookieParser = require('cookie-parser');
const multer = require('multer');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '_' + file.originalname);
  },
});
const upload = multer({ storage: storage });
const app = express();

app.set('view engine', 'ejs');

app.use('*/uploads', express.static('uploads'));

app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(express.json());
app.use(cookieParser());

app.get('/', Render.renderSignin);
app.post('/signin', AuthService.signIn);
app.post('/signout', AuthService.signOut);

app.get('/signup', Render.renderSignup);
app.post('/signup', AuthService.signUp);

app.get('/outbox', Render.renderOutbox);
app.post('/delete-outbox', OutboxService.deleteOutbox);

app.get('/inbox', Render.renderInbox);
app.post('/delete-inbox', InboxService.deleteInbox);

app.get('/compose', Render.renderCompose);
app.post('/send-email', upload.single('attachment'), ComposerService.sendEmail);

app.get('/email-detail', Render.renderEmailDetail);

app.use(express.static('public'));
app.listen(8000);
