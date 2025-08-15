const User = require('../models/User');

exports.getUsers = async (req, res) => {
  const users = await User.findAll({ where: { id: { [require('sequelize').Op.ne]: req.user.id } } });
  res.json(users);
};




