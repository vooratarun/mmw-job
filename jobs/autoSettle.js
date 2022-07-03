const axios = require("axios");

const env = process.env.NODE_ENV || "staging";
const msConfig = require("../config/msConfig.json")[env];

const autoSettle = async () => {
  const config = {
    method: "post",
    url: "https://mmw-match-prod-75xfeha6ha-el.a.run.app/ms/v1/match/autosettlement",
    headers: {}
  };

  return  axios(config).then(resp => resp.data);
};

module.exports = autoSettle;
