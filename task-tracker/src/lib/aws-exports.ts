// AWS Amplify Configuration for v6
// For development, we'll use a minimal config that won't cause errors
// Replace these with your actual AWS resource details when ready

const awsmobile = {
  Auth: {
    Cognito: {
      userPoolId: 'us-east-1_zgDJUTaz0',
      userPoolClientId: '33r43hsd8mnieaq6od54l42u8r',
      region: 'us-east-1',
    },
  },
  API: {
    GraphQL: {
      endpoint: 'https://xjv4mh7dczcmxpwpsyzx4jcrnu.appsync-api.us-east-1.amazonaws.com/graphql',
      region: 'us-east-1',
      defaultAuthMode: 'apiKey' as const,
      apiKey: 'da2-4qvis2fd7vg5nbghebco4f3pua',
    },
  },
};

export default awsmobile;
