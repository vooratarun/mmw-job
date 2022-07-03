const axios = require("axios");

const env = process.env.NODE_ENV || "staging";
const msConfig = require("../config/msConfig.json")[env];

const addCredits = async () => {
    const options = {
        method: "post",
        url: `${msConfig.match}/v1/addcredits?sports_id=1`,
        headers: {
            "Content-Type": "application/json"
        },
        data: {
        },
        json: true
    };
    return axios(options).then(resp => resp.data);
};

module.exports = addCredits;
