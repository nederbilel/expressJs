// Allows access only Monday-Friday between 09:00 and 17:00 local server time
module.exports = function workHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 1 = Mon, ... 6 = Sat
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isWorkingHour = hour >= 9 && hour < 17; // 17 excluded

  if (isWeekday && isWorkingHour) {
    return next();
  }

  res.status(403);
  res.render('closed', {
    title: 'Closed',
    message: 'The web application is only available Monday to Friday, from 9:00 to 17:00.'
  });
};
