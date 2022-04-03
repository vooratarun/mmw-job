const cron = require("node-cron");

const {sampleJob } = require("./jobs/");

//Every evening at 11:00
const sampleJobCron = cron.schedule("0 23 * * *", async () => {
  sampleJob();
}, {scheduled: false}
);

const start = () => {
  sampleJobCron.start();
};

module.exports = {
    start
};
