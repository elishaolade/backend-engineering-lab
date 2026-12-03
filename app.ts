console.log('Application started');

import { PgBoss } from 'pg-boss';

async function app() {
    const boss = new PgBoss({
        host: '127.0.0.1',
        port: 5432,
        database: 'test',
        user: 'pg-boss',
        password: 'pg-boss'
    });

    /* start() - 1st one creates pg-boss tables in their own schema */
    await boss.start();

    const queue = 'app-queue';

    /* createQueue() - creates a new queue or stream of jobs */
    await boss.createQueue(queue);

    /* schedule() schedules frequency */
    await boss.schedule(queue, '* * * * *', { arg1: 'schedule me'});

    /* send() - creates a new job and returns the job id */
    const id = await boss.send(queue, { arg: 'read me'});

    console.log(`created job ${id} in queue ${queue}`);

    /* work() - registers worker or handler for queue */
    await boss.work(queue, async([job]) => {
        console.log('Hello world');
        console.log(`received job ${job.id} with data ${JSON.stringify(job.data)}`);
    })
}

app()
    .catch(err => {
        console.log(err);
    })