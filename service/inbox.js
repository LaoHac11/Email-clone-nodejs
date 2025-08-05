const { createMySQLConnection } = require('../dbconn');
const { getUserIdFromReq } = require('../lib');

const deleteInbox = async (req, res) => {
  const userId = getUserIdFromReq(req);
  const { ids: emailIds } = req.body;

  if (userId === undefined) res.render('err', { errMsg: 'Require user id' });

  const sql = `UPDATE wpr2101040023.email SET sender_deleted = 1 WHERE id IN (?)`;

  const conn = await createMySQLConnection();

  try {
    await conn.query(sql, [emailIds]);
    return res.status(200).json({ message: 'success' });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Internal server error' });
  } finally {
    conn.end();
  }
};

module.exports = { deleteInbox };
