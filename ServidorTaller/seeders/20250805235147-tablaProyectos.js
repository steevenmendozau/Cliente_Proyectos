'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface) {
    for (let i = 1; i <= 2; i++) {
      await queryInterface.bulkInsert('Proyectos', [{
        grupo: `Grupo ${i}`,
        titulo: `Proyecto ${i}`,
        calificacion: Math.floor(Math.random() * 11), 
        createdAt: new Date(),
        updatedAt: new Date()
      }], {});
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Proyectos', null, {});
  }
};
