const axios = require("axios");

const env = process.env.NODE_ENV || "development";
const msConfig = require("../config/msConfig.json")[env];

const sampleJob = async () => {
    const options = {
        method: "get",
        url: `${msConfig.ncms}/v1/job/studentinfo-counts`,
        headers: {
            "Content-Type": "application/json"
        },
        data: {
        },
        json: true
    };
    return axios(options).then(resp => resp.data);
};

module.exports = sampleJob;
