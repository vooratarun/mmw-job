const axios = require("axios");
const fs = require("fs");
const moment = require("moment");

const  user = {
  "id" : "ef4599b6-5c95-445b-aa13-bef0a5d16df1",
  mobile : "9581129423"
};

const login = async () => {

  const data = JSON.stringify({
    "mobile_no": user.mobile
  });

  const config = {
    method: "post",
    url: "http://3.111.140.16:3000/auth/v1/auth/login",
    headers: {
      "Content-Type": "application/json"
    },
    data
  };

  await axios(config);

};

const verifyLoginAndToken = async () => {

  const data = JSON.stringify({
    "id": user.id,
    "otp": "1111"
  });

  const config = {
    method: "post",
    url: "http://3.111.140.16:3000/auth/v1/auth/login/verify",
    headers: {
      "Content-Type": "application/json"
    },
    data
  };

  const response = await axios(config);
  return response.data.data.authToken;

};

const withdrawOrder = async (token, requestGroup) => {

  const data = JSON.stringify({
    "amount": 2,
    "request_group" : requestGroup
  });
  const config = {
    method: "post",
    url: "http://localhost:4000/ps/v1/create-withdraw-order",
    headers: {
      "Authorization": `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    data
  };

  console.log("processing request....");
  axios(config).then((res) => {
    // console.log(res.data);
    fs.appendFileSync(`./response_${requestGroup}.txt`,`${JSON.stringify(res.data,null,4)}\n\n`);
  }).catch((e) => {
    // console.log(e.response.data);
   // fs.appendFileSync(`./response_${requestGroup}.txt`,`${JSON.stringify((e.response.data || "error"),null,4)}\n\n`);
  });
};

const main = async () => {

  try {
    await login();
    const token = await verifyLoginAndToken();

    console.log(token);
    if (!token) {
      console.log("Token Error");
    }

    let requestGroup = moment.now();

    for(let i = 0; i < 1000; i+=1) {
      withdrawOrder(token,requestGroup).then().catch();
    }
  } catch (e) {
    // console.log(e);
  }
};


const deleteTransProgress = async () => {

  const data = JSON.stringify({
    "user_id": user.id
  });
  const config = {
    method: "post",
    url: "http://localhost:4000/ps/v1/delete-trans-progress/",
    headers: {
      "Content-Type": "application/json",
    },
    data
  };

  console.log("processing request....");
  try {
    await axios(config)
  }catch (e) {

  }
  return 1;
};


const withdrawJob = async () => {

  console.log("running job...");

  await deleteTransProgress();
  main().then().catch();

  return "success";
};

module.exports = withdrawJob;
