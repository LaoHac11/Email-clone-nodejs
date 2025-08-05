const { getUserIdFromReq } = require('../lib');

const renderSignin = (req, res) => {
  const userId = getUserIdFromReq(req);

  if (userId) {
    return res.redirect('/inbox');
  } else {
    res.render('signin', {
      title: 'Sign in page',
    });
  }
};

const renderSignup = (req, res) => {
  res.render('signup', {
    title: 'Sign up to use our service',
  });
};

module.exports = { renderSignin, renderSignup };
