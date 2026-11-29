const Sequelize = require('sequelize');

/* const sequelize = new Sequelize('taqueria', 'avnadmin', '', {
  host: '',
  dialect: 'postgres',
  port: 24980,
}); */

const sequelize = new Sequelize({
  database: "taqueria",
  username: "avnadmin",
  password: "#",
  host: "",
  port: 24980,
  dialect: "postgres",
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