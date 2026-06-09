import paciente from './pacienteSeeders.js'; 

const runSeeds = async () => {
  try {
    console.log('Iniciando seeding (IF NOT EXISTS)...');
    console.log('Verificando e insertando datos...');
    
    await paciente.up(); 

    console.log('Se completaron todos los seeders con éxito');
    process.exit(0);
  } catch (error) {
    console.error('Error al ejecutar los seeders:', error);
    process.exit(1);
  }
};

runSeeds();