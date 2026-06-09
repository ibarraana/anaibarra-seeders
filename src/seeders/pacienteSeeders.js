import Paciente from '../models/Paciente.js'; 

export default {
  up: async () => {
    const pacientes = [
      {
        dniPaciente: 5544,
        nombre: 'Ana Ibarra',
        fechaNacimiento: new Date('1899-05-15'),
        direccion: 'Capilla del monte',
        telefono: '555555555',
        datosContactoEmergencia: 'Mi hija sol 454554444'
      },
      {
        dniPaciente: 5545,
        nombre: 'Maria Ibarra',
        fechaNacimiento: new Date('1999-10-22'),
        direccion: 'Capilla del Monte',
        telefono: '555555556',
        datosContactoEmergencia: 'Mi hija sol 454554444'
      }
    ];

    for (const pac of pacientes) {
      await Paciente.findOrCreate({
        where: { dniPaciente: pac.dniPaciente },
        defaults: pac
      });
    }
  },

  down: async (queryInterface) => {
    const qI = queryInterface || Paciente.sequelize.getQueryInterface();
    await qI.bulkDelete(Paciente.tableName, null, {});
  }
};