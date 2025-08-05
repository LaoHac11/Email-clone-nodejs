const { createMySQLConnection } = require('../dbconn');
const { getUserIdFromReq, getUsernameFromReq, formatDate } = require('../lib');

const renderOutbox = async (req, res) => {
  const userId = getUserIdFromReq(req);
  const username = getUsernameFromReq(req);
  const page = parseInt(req.query.page) || 1;

  if (userId === undefined) {
    res.render('err', { errMsg: 'Require user id' });
    return;
  }

  const limit = parseInt(req.query.limit) || 5;
  const offset = (page - 1) * limit;

  const getAllOutboxSql = `
    SELECT 
      wpr2101040023.email.id, 
      wpr2101040023.email.sender_id, 
      wpr2101040023.email.recipient_id, 
      wpr2101040023.email.subject, 
      wpr2101040023.email.body, 
      wpr2101040023.email.attachment_path, 
      wpr2101040023.email.sent_at, 
      wpr2101040023.email.receiver_deleted, 
      wpr2101040023.user.username as recipient_fullname 
    FROM wpr2101040023.email 
    LEFT JOIN wpr2101040023.user ON wpr2101040023.email.recipient_id=wpr2101040023.user.id 
    WHERE receiver_deleted = 0 AND sender_id= ${userId}
  `;

  const sql = `
    SELECT 
      wpr2101040023.email.id, 
      wpr2101040023.email.sender_id, 
      wpr2101040023.email.recipient_id, 
      wpr2101040023.email.subject, 
      wpr2101040023.email.body, 
      wpr2101040023.email.attachment_path, 
      wpr2101040023.email.sent_at, 
      wpr2101040023.email.receiver_deleted, 
      wpr2101040023.user.username as recipient_fullname 
    FROM wpr2101040023.email 
    LEFT JOIN wpr2101040023.user ON wpr2101040023.email.recipient_id=wpr2101040023.user.id 
    WHERE receiver_deleted = 0 AND sender_id= ${userId}
    ORDER BY sent_at DESC 
    LIMIT ${limit} 
    OFFSET ${offset};
  `;

  const conn = createMySQLConnection();

  const [allOutbox] = await conn.query(getAllOutboxSql);
  const totalPages = Math.ceil(allOutbox.length / limit);

  const [rows] = await conn.query(sql);

  res.render('outbox', {
    sentEmailList: rows,
    limit,
    offset,
    username,
    totalPages: totalPages,
    currentPage: page,
    formatDate: formatDate,
  });
};

module.exports = {
  renderOutbox,
};
