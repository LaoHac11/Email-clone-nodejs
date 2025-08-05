const { createMySQLConnection } = require('../dbconn');

const signIn = async (req, res) => {
  const { email, password } = req.body;
  const sql = `SELECT * FROM wpr2101040023.user WHERE email = ? AND password = ?`;

  const conn = createMySQLConnection();

  try {
    const [results] = await conn.execute(sql, [email, password]);

    if (results.length > 0) {
      const user = results[0];
      res.cookie('userId', user.id, {
        httpOnly: true,
      });
      res.cookie('username', user.username, {
        httpOnly: true,
      });
      return res.status(200).json(user);
    } else {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  } finally {
    conn.end();
  }
};

const signUp = async (req, res) => {
  const { fullname, email, password } = req.body;

  const searchEmailSql = `SELECT * FROM wpr2101040023.user WHERE email = ?`;
  const signupSql = `
    INSERT INTO wpr2101040023.user (username, email, password)
    VALUES (?, ?, ?)
    `;

  const conn = createMySQLConnection();

  try {
    const [results] = await conn.query(searchEmailSql, [email]);

    if (results.length > 0) {
      return res
        .status(401)
        .json({ error: 'This email address is already used' });
    }

    await conn.query(signupSql, [fullname, email, password]);
    return res.status(200).json('Sucess');
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: 'Internal server error' });
  } finally {
    conn.end();
  }
};

const signOut = (req, res) => {
  res.clearCookie('userId');
  res.clearCookie('username');
  return res.status(200).json({ message: 'success' });
};

module.exports = {
  signIn,
  signUp,
  signOut,
};
