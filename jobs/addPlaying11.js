const axios = require("axios");

const env = process.env.NODE_ENV || "development";
const msConfig = require("../config/msConfig.json")[env];

const addPlaying11 = async () => {
    const options = {
        method: "post",
        url: `${msConfig.match}/v1/addplaying11`,
        headers: {
            "Content-Type": "application/json"
        },
        data: {
        },
        json: true
    };
    return axios(options).then(resp => resp.data);
};

module.exports = addPlaying11;
