const { CognitoJwtVerifier } = require("aws-jwt-verify");

const verifier = CognitoJwtVerifier.create({
    userPoolId: "eu-north-1_4fotrVotm",
    tokenUse: "access",
    clientId: "440utcu7gjju3m4bbk4elk6vnb"
});

exports.handler = async (event) => {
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

    const accessToken = event.queryStringParameters.Authorizer;

    try {
        const payload = await verifier.verify(accessToken);
        authResponse.policyDocument.Statement[0].Effect = "Allow";
        authResponse.context.username = payload.username;
    } catch {
        console.log("Token is not valid");
    }

  return authResponse;
};

