const axios = require("axios");

const env = process.env.NODE_ENV || "staging";
const msConfig = require("../config/msConfig.json")[env];

const addMegacontests = async () => {
    const options = {
        method: "post",
        url: `${msConfig.match}/v1/match/addmegacontests`,
        headers: {
            "Content-Type": "application/json"
        }
    };
    return axios(options).then(resp => resp.data)
      .catch((err) => console.log);
};

module.exports = addMegacontests;
