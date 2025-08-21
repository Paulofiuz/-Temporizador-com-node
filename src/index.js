const schedule = require('node-schedule');

const tarefa1 = schedule.scheduleJob('45 8 * * *', () => {
  console.log(`Executando tarefa agendada às 8:45h! Segundo atual: ${new Date().getSeconds()}`);
});

setTimeout(() => {
  tarefa1.cancel();
  console.log('Cancelando tarefa!');
}, 2000);

const regra = new schedule.RecurrenceRule();
regra.dayOfWeek = [new schedule.Range(1, 5)]; 
regra.hour = 12;
regra.minute = 0;
regra.second = 30;

const tarefa2 = schedule.scheduleJob(regra, () => {
  console.log(`Executando tarefa 2 às 12:00:30! Segundo atual: ${new Date().getSeconds()}`);
});
