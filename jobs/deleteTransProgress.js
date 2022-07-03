const axios = require("axios");
const fs = require("fs");
const moment = require("moment");
const msConfig = require("../config/msConfig.json")[process.env.NODE_ENV];


const deleteTransProgressAPI = async () => {

  const data = JSON.stringify({
    "key" :"value"
  });
  const config = {
    method: "post",
    url: `${msConfig.payment}v1/delete-trans-progress/`,
    headers: {
      "Content-Type": "application/json",
      "Authorization" : msConfig.admin_basic_auth
    },
    data
  };

  console.log("processing request....");
  try {
    await axios(config)
  }catch (e) {
    console.log(e);

  }
  return 1;
};


const deleteTransProgress = async () => {

  console.log("running deleteTransProgress...");

  await deleteTransProgressAPI();

  return "success";
};

module.exports = deleteTransProgress;
