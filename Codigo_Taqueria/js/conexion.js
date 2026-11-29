const Sequelize = require('sequelize');

/* const sequelize = new Sequelize('', '', '', {
  host: '',
  dialect: '',
  port: ,
}); */

const sequelize = new Sequelize({
  database: "",
  username: "",
  password: "",
  host: "",
  port: "",
  dialect: "",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
});

// Probar la conexión
sequelize.authenticate()
  .then(() => {
    console.log('Conexión exitosa a la base de datos.');
  })
  .catch((error) => {
    console.error('No se pudo conectar a la base de datos:', error);
  });

module.exports = sequelize;