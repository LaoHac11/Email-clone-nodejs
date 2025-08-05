const getUserIdFromReq = (req) => {
  const userId = req.cookies.userId;
  return userId;
};

const getUsernameFromReq = (req) => {
  const username = req.cookies.username;
  return username;
};

const formatDate = (date) => {
  const options = {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  };

  const formatter = new Intl.DateTimeFormat('en-US', options);
  const formattedDate = formatter.format(date);

  const [datePart, timePart] = formattedDate.split(', ');
  const [month, day, year] = datePart.split('/');
  const [hour, minute] = timePart.split(':');

  return `${month}/${day}/${year} - ${hour}:${minute}`;
};

module.exports = {
  getUserIdFromReq,
  getUsernameFromReq,
  formatDate,
};
