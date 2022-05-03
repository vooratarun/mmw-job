const axios = require("axios");

const env = process.env.NODE_ENV || "staging";
const msConfig = require("../config/msConfig.json")[env];

const DepositOrder = async () => {
    const options = {
        method: "post",
        url: `http://localhost:4000/ps/v1/deposit-order-cron/`,
        headers: {
            "Content-Type": "application/json"
        },
        data: {
            "start_time" : "10 min",
            "end_time" : "5 min"
        },
        json: true
    };
    return axios(options).then(resp => resp.data);
};

module.exports = DepositOrder;
