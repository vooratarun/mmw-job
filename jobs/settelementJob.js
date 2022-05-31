const axios = require("axios");
const fs = require("fs");
const moment = require("moment");
const msConfig = require("../config/msConfig.json")[process.env.NODE_ENV];


const settelementJobAPI = async () => {

  const data = JSON.stringify({
    "key" :"value"
  });
  const config = {
    method: "post",
    url: `${msConfig.match}v1/match/startsettlement`,
    headers: {
      "Content-Type": "application/json",
      "Authorization" : msConfig.admin_basic_auth
    },
    data
  };

  console.log("processing request settelementJob....");
  try {
    await axios(config)
  }catch (e) {
    console.log(e);

  }
  return 1;
};


const settelementJob = async () => {

  console.log("running settelementJob...");

  await settelementJobAPI();

  return "success";
};

module.exports = settelementJob;
