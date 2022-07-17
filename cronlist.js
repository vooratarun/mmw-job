const cron = require("node-cron");

const {sampleJob,
  addCredits,
  addCreditsSports2,
  addPlaying11,
  updateLiveScore,
  autoSettle,
  DepositOrder,
  deleteTransProgress,
  settelementJob,
  updateMatches,
  addMegacontests,
  addNormalContests
} = require("./jobs/");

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


const addCreditsSports2Cron = cron.schedule("*/60 * * * *", async () => {
    console.log(" addCreditsCron running every hour ");
    try {
      let result =  await addCreditsSports2();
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



// const autoSettleCron = cron.schedule("*/5 * * * *", async () => {
//     console.log("autoSettleCron running every 5 min");
//     try {
//       let result =  await autoSettle();
//       console.log("autoSettleCron result here",result);
//     } catch (e) {
//       console.log("autoSettleCron error here",e);
//     }
//   }, {scheduled: false}
// );

const DepositOrderCron = cron.schedule("*/15 * * * *", async () => {
    console.log("DepositOrderCron running every 15 min");
    try {
      let result =  await DepositOrder();
      console.log("DepositOrderCron result here",result);
    } catch (e) {
      console.log("DepositOrderCron error here",e.message);
    }
  }, {scheduled: false}
);

const deleteTransProgressCron = cron.schedule("*/10 * * * *", async () => {
    console.log("deleteTransProgress running every 10 min");
    try {
      let result =  await deleteTransProgress();
      console.log("deleteTransProgress result here",result);
    } catch (e) {
      console.log("deleteTransProgress error here",e.message);
    }
  }, {scheduled: false}
);

const settelementJobCron = cron.schedule("*/5 * * * *", async () => {
    console.log("settelementJob running every 5 min");
    try {
      let result =  await settelementJob();
      console.log("settelementJob result here",result);
    } catch (e) {
      console.log("settelementJob error here",e.message);
    }
  }, {scheduled: false}
);

const updateMatchesCron = cron.schedule("*/15 * * * *", async () => {
    console.log(" updateMatches running every 15 mins ");
    try {
      let result =  await updateMatches();
      console.log("updateMatches result here",result);
    }catch (e) {
      console.log("updateMatches error here",e);
    }
  }, {scheduled: false}
);

const addMegacontestsCron = cron.schedule("*/5 * * * *", async () => {
    console.log(" addMegacontestsCron running every 5 min ");
    try {
      let result =  await addMegacontests();
      console.log("addMegacontestsCron result here",result);
    }catch (e) {
      console.log("addMegacontestsCron error here",e);
    }
  }, {scheduled: false}
);

const addNormalContestsCron = cron.schedule("*/5 * * * *", async () => {
    console.log(" addNormalContestsCron running every 5 min ");
    try {
      let result =  await addNormalContests();
      console.log("addNormalContestsCron result here",result);
    }catch (e) {
      console.log("addNormalContestsCron error here",e);
    }
  }, {scheduled: false}
);


const start = () => {
  addCreditsCron.start();
  addCreditsSports2Cron.start();
  addPlaying11Cron.start();
  updateLiveScoreCron.start();
  DepositOrderCron.start();
  deleteTransProgressCron.start();
  settelementJobCron.start();
  updateMatchesCron.start();
  addMegacontestsCron.start();
  addNormalContestsCron.start();
};

module.exports = {
    start
};
