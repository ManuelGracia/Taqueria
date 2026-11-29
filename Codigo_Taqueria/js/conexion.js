const Sequelize = require('sequelize');

/* const sequelize = new Sequelize('taqueria', 'avnadmin', 'AVNS_NLQWOQjbAVv0aRfSTmb', {
  host: 'pg-taqueria-taqueria.k.aivencloud.com',
  dialect: 'postgres',
  port: 19999,
}); */

const sequelize = new Sequelize({
  database: "taqueria",
  username: "avnadmin",
  password: "AVNS_NLQWOQjbAVv0aRfSTmb",
  host: "pg-taqueria-taqueria.k.aivencloud.com",
  port: 19999,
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