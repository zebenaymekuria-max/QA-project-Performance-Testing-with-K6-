import http from 'k6/http';
import { check, sleep } from 'k6';

const users = JSON.parse(open('../data/users.json'));
export let options = {
  vus: 2,
  iterations: users.length,
  thresholds: {
    http_req_duration: ['p(95)<500'],// 95th percentile response time should be less than 500ms
    http_req_failed: ['rate<0.01'],// Less than 1% of requests should fail
    checks: ['rate>0.01'],// At least 1% of checks should pass
  },
cloud: {
    // Project: Default project
   projectID: 6417522,
    // Test runs with the same name groups test runs together.
    name: 'Validate-Response-OrangeHRM',
  }
};

export default function () {
  const user = users[__ITER];// Get the user for this VU

  const res = http.post('https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate');

  console.log(`User: ${user.username}, Response status: ${res.status}`);
  // check the response body for specific content
 if(user.valid) {
  check(res,{
    'status code 200': (r) => r.status === 200,
    'valid user': (r) => r.body.includes('OrangeHRM'), 
  })
 }else{
  check(res,{
    'invalid user': (r) => r.status ===200,
    'invalid user message': (r) => r.body.includes('Invalid credentials')|| r.body.includes('error'),
  })
 }

  sleep(1);
}
