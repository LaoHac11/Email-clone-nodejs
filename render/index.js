const { renderEmailDetail } = require('./detailEmail');
const { renderInbox } = require('./inbox');
const { renderOutbox } = require('./outbox');
const { renderCompose } = require('./compose');
const { renderSignin, renderSignup } = require('./auth');

module.exports = {
  renderEmailDetail,
  renderInbox,
  renderOutbox,
  renderCompose,
  renderSignin,
  renderSignup,
};
