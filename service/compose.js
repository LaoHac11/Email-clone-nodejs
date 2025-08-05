const { createMySQLConnection } = require('../dbconn');
const { getUserIdFromReq } = require('../lib');

const sendEmail = async (req, res) => {
  try {
    const attachment = req.file;

    const { recipientId, subject, body } = req.body;

    const userId = getUserIdFromReq(req);
    if (userId === undefined)
      return res.status(400).json({ error: 'Require user id in cookie' });

    if (recipientId === undefined)
      return res.status(400).json({ error: 'Require recipient' });

    const sentAt = new Date();
    let attachmentPath = attachment === undefined ? null : attachment.path;

    const composeSql = `
      INSERT INTO wpr2101040023.email
      (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES 
      (?, ?, ?, ?, ?, ?)
    `;

    let finalSubject = subject;
    if (subject === undefined || subject.trim() === '')
      finalSubject = '(no subject)';

    const conn = createMySQLConnection();
    await conn.query(composeSql, [
      userId,
      recipientId,
      finalSubject,
      body,
      attachmentPath,
      sentAt,
    ]);
    return res.status(200).json('Sucess');
  } catch (error) {
    console.log('Error uploading file' + error);
    return res.status(500).json({ error: 'Internal server error' + error });
  }
};

module.exports = { sendEmail };
