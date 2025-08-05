const { createMySQLConnection } = require('./dbconn');
const connection = createMySQLConnection();

const createDatabase = async () => {
  try {
    await connection.connect();

    await connection.query('CREATE DATABASE IF NOT EXISTS wpr2101040023');

    await connection.query('USE wpr2101040023');

    await connection.query(`
      CREATE TABLE IF NOT EXISTS user (
        id INT PRIMARY KEY AUTO_INCREMENT,
        username VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL
      )
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS email (
        id INT PRIMARY KEY AUTO_INCREMENT,
        sender_id INT,
        recipient_id INT,
        subject VARCHAR(255),
        body TEXT,
        attachment_path VARCHAR(255),
        sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        sender_deleted INT NOT NULL DEFAULT(0),
        receiver_deleted INT NOT NULL DEFAULT(0),
        FOREIGN KEY (sender_id) REFERENCES user(id),
        FOREIGN KEY (recipient_id) REFERENCES user(id)
      )
    `);

    initData();
  } catch (error) {
    throw new Error(error.message);
  }
};

const initData = async () => {
  try {
    await connection.connect();

    // users
    await connection.query(`
      INSERT IGNORE INTO user (username, email, password)
      VALUES ('Admin', 'a@a.com', '123')
    `);

    await connection.query(`
      INSERT IGNORE INTO user (username, email, password)
      VALUES ('Nam Anh', 'namanh@gmail.com', 'Nam Anh1')
    `);

    await connection.query(`
      INSERT IGNORE INTO user (username, email, password)
      VALUES ('Test User', 'user@test.com', 'Test1')
    `);

    // email
    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (1, 2, 'Welcome to Our Platform', 'Welcome', 'https://buffer.com/cdn-cgi/image/w=1000,fit=contain,q=90,f=auto/library/content/images/size/w1200/2024/10/free-images.jpg', '2024-11-2 00:41')
    `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (1, 3, 'Test email again', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sit amet neque eu mi dignissim dictum sit amet eu nisi. Praesent blandit felis eu nibh imperdiet, et molestie velit dictum. Sed et sodales est. Praesent a congue felis. Nullam auctor imperdiet augue sed vestibulum. Aliquam suscipit sed nisi quis pretium. Pellentesque et ornare nulla, mollis imperdiet nibh. Aenean ac dui semper, ornare mi eget, dignissim nunc.', '', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (3, 1, 'Request for Additional Support', 'Hello Admin', '', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (2, 1, 'Feedback on Recent Update', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sit amet neque eu mi dignissim dictum sit amet eu nisi. Praesent blandit felis eu nibh imperdiet', '', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (1, 2, 'Cigarette', 'Hello bro', 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?q=80&w=1000&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW1hZ2V8ZW58MHx8MHx8fDA%3D', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (1, 3, 'Pistol', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sit amet neque eu mi dignissim dictum sit amet eu nisi. Praesent blandit felis eu nibh imperdiet, et molestie velit dictum. Sed et sodales est. Praesent a congue felis. Nullam auctor imperdiet augue sed vestibulum. Aliquam suscipit sed nisi quis pretium. Pellentesque et ornare nulla, mollis imperdiet nibh. Aenean ac dui semper, ornare mi eget, dignissim nunc.', '', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (3, 1, 'Appocalyse', 'Cry', '', '2024-11-2 00:41')
  `);

    await connection.query(`
      INSERT INTO email (sender_id, recipient_id, subject, body, attachment_path, sent_at)
      VALUES (2, 1, 'Test email again', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sit amet neque eu mi dignissim dictum sit amet eu nisi. Praesent blandit felis eu nibh imperdiet', '', '2024-11-2 00:41')
  `);

    await connection.end();
  } catch (error) {
    throw new Error(error.message);
  }
};

createDatabase();
