/*
 * HELLO WORLD PG BOSS
 * ===================
 * 1. Prompts user to take the date and time from user
 * 2. Takes date and time from user
 * 3. Converts input into a date and time
 * 4. Schedule pg-boss to print hello function
 */
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { PgBoss } from 'pg-boss';

async function app() {
    console.log("Connecting to PostgreSQL...");
        const boss = await new PgBoss({
        host: 'localhost',
        port: 5432,
        database: 'test',
        user: 'pg-boss',
        password: 'pg-boss'
    });
    await boss.start();
    console.log("Connected to PostgreSQL");
    const rl = await readline.createInterface({ input, output });
    const answer = await rl.question('\nWhat date and time do you want to print "Hello world?" ');
    rl.close(); 
    
    const queue = 'date-scheduler-test';
    await boss.createQueue(queue);
    const jobId = await boss.send(
        queue,
        { arg1: answer },
        { startAfter: answer }
    );

    console.log("Job ID:", jobId);
    console.log("Scheduled for:", answer);
    console.log("Current time:", new Date().toISOString());
    await boss.work(queue, async ([job]) => {
        console.log("Hello world!");
        console.log("Executed at:", new Date());
        console.log("Job data:", job.data);
    });

    console.log("Worker registered");

}
app();