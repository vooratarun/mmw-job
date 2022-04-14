const axios = require("axios");

const env = process.env.NODE_ENV || "development";
const msConfig = require("../config/msConfig.json")[env];

const updateLiveScore = async () => {
    const options = {
        method: "get",
        url: `${msConfig.match}/v1/updatelivescore`,
        headers: {
            "Content-Type": "application/json"
        },
        data: {
        },
        json: true
    };
    return axios(options).then(resp => resp.data);
};

module.exports = updateLiveScore;
