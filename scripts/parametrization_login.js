import http from 'k6/http';
import { check, sleep } from 'k6';

const users = JSON.parse(open('../data/users.json'));

export let options = {
  vus: 3,
  iterations: users.length,
  thresholds: {
    http_req_duration: ['p(95)<500'],// 95th percentile response time should be less than 200ms
    http_req_failed: ['rate<0.01'],// Less than 1% of requests should fail
    checks: ['rate>0.01'],// At least 1% of checks should pass
  },
};

export default function () {
  const user = users[__VU - 1];// Get the user for this VU

  const res = http.get('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  console.log(`User: ${user.username}, Response status: ${res.status}`);
  // console.log(res.body);

  check(res, {
    'status code 200': (r) => r.status === 200,
    'response time < 2s': (r) => r.timings.duration < 2000,
    'page contains OrangeHRM': (r) => r.body.includes('OrangeHRM'), 
  });

  sleep(1);
}
