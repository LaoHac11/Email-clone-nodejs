const { createMySQLConnection } = require('../dbconn');
const { getUserIdFromReq, getUsernameFromReq } = require('../lib');

const renderEmailDetail = async (req, res) => {
  const userId = getUserIdFromReq(req);
  const username = getUsernameFromReq(req);

  if (userId === undefined) res.render('err', { errMsg: 'Require user id' });

  var emailId = req.query.emailId;

  if (emailId === undefined) {
    res.render('err', { errMsg: 'Require email id' });
    return;
  }

  const sql =
    'SELECT * FROM wpr2101040023.email \
    WHERE id=' +
    emailId +
    ' \
    AND (sender_id=' +
    userId +
    ' OR recipient_id=' +
    userId +
    ');';

  const conn = await createMySQLConnection();
  const [rows] = await conn.query(sql);

  if (rows.length === 0) {
    res.render('err', { errMsg: 'Email not exist' });
    return;
  }

  res.render('emaildetail', { email: rows[0], username });
};

module.exports = {
  renderEmailDetail,
};
