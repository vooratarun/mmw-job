const cron = require("node-cron");

const {sampleJob, addCredits, addPlaying11, updateLiveScore } = require("./jobs/");

// Every evening at 11:00
const sampleJobCron = cron.schedule("* * * * *", async () => {
  sampleJob();
}, {scheduled: false}
);


// every 1 hour
const addCreditsCron = cron.schedule("*/60 * * * *", async () => {
    console.log(" addCreditsCron running every hour ");
    try {
       let result =  await addCredits();
        console.log("addCredits result here",result);
    }catch (e) {
      console.log("addCredits error here",e);
    }
  }, {scheduled: false}
);


// every 2 min
const addPlaying11Cron = cron.schedule("*/2 * * * *", async () => {
    console.log("addPlaying11Cron running every 2 min");
    try {
      let result =  await  addPlaying11();
      console.log("addPlaying11 result here",result);
    } catch (e) {
      console.log("addPlaying11Cron error here",e);
    }
  }, {scheduled: false}
);

// every 1 mins
const updateLiveScoreCron = cron.schedule("*/1 * * * *", async () => {
    console.log( "updateLiveScoreCronrunning every 1 min");
    try {
     let result = await  updateLiveScore();
      console.log("updateLiveScoreCronrunning result here",result);
    } catch (e) {
      console.log("updateLiveScoreCron error here",e);
    }

  }, {scheduled: false}
);



const start = () => {
  sampleJobCron.start();
  addCreditsCron.start();
  addPlaying11Cron.start();
  updateLiveScoreCron.start();

};

module.exports = {
    start
};
