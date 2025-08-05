const { createMySQLConnection } = require('../dbconn');
const { getUserIdFromReq, getUsernameFromReq } = require('../lib');

const renderCompose = async (req, res) => {
  const username = getUsernameFromReq(req);
  const userId = getUserIdFromReq(req);
  const recipientListSQL =
    `SELECT * FROM wpr2101040023.user WHERE NOT id=` + userId;
  const conn = await createMySQLConnection();
  const [rows] = await conn.query(recipientListSQL);
  res.render('compose', {
    title: 'Send new email',
    username,
    recipientList: rows,
  });
};

module.exports = { renderCompose };
