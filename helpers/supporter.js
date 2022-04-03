const storeObject = {
    jobs: []
};

const getResponseObject = ()=> ({
	status: "success",
	message: "",
	data: {},
	errorCode: null
});

module.exports = {
    storeObject,
	getResponseObject
};
