import 'dotenv/config';

const { PHOTON_CLIENT_ID, PHOTON_CLIENT_SECRET } = process.env;

async function getToken() {
  const res = await fetch('https://auth.neutron.health/oauth/token', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      client_id: PHOTON_CLIENT_ID,
      client_secret: PHOTON_CLIENT_SECRET,
      audience: 'https://api.neutron.health',
      grant_type: 'client_credentials',
    }),
  });
  if (!res.ok) throw new Error(`Token: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

async function createPatient(token) {
  const mutation = `
    mutation CreatePatient(
      $externalId: ID
      $name: NameInput!
      $dateOfBirth: AWSDate!
      $sex: SexType!
      $phone: AWSPhone!
      $email: AWSEmail
    ) {
      createPatient(
        externalId: $externalId
        name: $name
        dateOfBirth: $dateOfBirth
        sex: $sex
        phone: $phone
        email: $email
      ) {
        id
        externalId
        name { full }
      }
    }
  `;
  const res = await fetch('https://api.neutron.health/graphql', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      query: mutation,
      variables: {
        externalId: 'arun-test-001',
        name: { first: 'Test', last: 'Patient' },
        dateOfBirth: '1990-01-01',
        sex: 'MALE',
        phone: '+12125550199',
        email: 'test@example.com',
      },
    }),
  });
  const json = await res.json();
  console.log(JSON.stringify(json, null, 2));
  return json.data?.createPatient?.id;
}

(async () => {
  console.time('total');
  const token = await getToken();
  console.log('Token acquired, length:', token.length);
  const patientId = await createPatient(token);
  console.log('Patient ID:', patientId);
  console.timeEnd('total');
})();