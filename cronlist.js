const cron = require("node-cron");

const {sampleJob, addCredits, addCreditsSports2, addPlaying11, updateLiveScore } = require("./jobs/");

//Every evening at 11:00
const sampleJobCron = cron.schedule("0 23 * * *", async () => {
  sampleJob();
}, {scheduled: false}
);


// every 1 hour
const addCreditsCron = cron.schedule("*/60 * * * *", async () => {
  console.log("running every hour");
  addCredits();
  }, {scheduled: false}
);

const addCreditsSports2Cron = cron.schedule("*/60 * * * *", async () => {
    console.log("running every hour");
  addCreditsSports2();
  }, {scheduled: false}
);


// every 2 min
const addPlaying11Cron = cron.schedule("*/2 * * * *", async () => {
  console.log("running every 2 min");

  addPlaying11();
  }, {scheduled: false}
);


// every 1 mins
const updateLiveScoreCron = cron.schedule("*/1 * * * *", async () => {
  console.log("running every 1 min");
  updateLiveScore();
  }, {scheduled: false}
);



const start = () => {
  sampleJobCron.start();
  addCreditsCron.start();
  addCreditsSports2Cron.start();
  addPlaying11Cron.start();
  updateLiveScoreCron.start();

};

module.exports = {
    start
};
