const axios = require("axios");

const env = process.env.NODE_ENV || "staging";
const msConfig = require("../config/msConfig.json")[env];

const DepositOrder = async () => {
    const options = {
        method: "post",
        url: `${msConfig.payment}v1/deposit-order-cron/`,
        headers: {
            "Content-Type": "application/json",
            "Authorization" : msConfig.admin_basic_auth
        },
        data: {
            "start_time" : "10 min",
            "end_time" : "5 min"
        },
        json: true
    };
    console.log("DepositOrder url",options.url);
    return axios(options).then(resp => resp.data);
};

module.exports = DepositOrder;

