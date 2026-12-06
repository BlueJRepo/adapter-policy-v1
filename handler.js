
exports.overduePolicies = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "getOverdudePolicies function executed successfully!",
    }),
  };
};


exports.persistPolicies = async (event) => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      message: "persistPolicies function executed successfully!",
    }),
  };
};
