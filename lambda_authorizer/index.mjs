export const handler = async (event) => {
  const authResponse = {
    "principalId": "me",
    "policyDocument": {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Action": "execute-api:Invoke",
          "Effect": "Deny",
          "Resource": "arn:aws:execute-api:eu-north-1:279188396846:li6fy1ipz4/production/$connect"
        }
      ]
    },
    "context": {
      "username": ""
    }
  };
  
  if (event.queryStringParameters.Authorizer === "something_secret") {
    authResponse.policyDocument.Statement[0].Effect = "Allow";
  }

  return authResponse;
};
