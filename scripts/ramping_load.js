import http from "k6/http";
import { check , sleep} from "k6";

export let options = {
  scenarios: {
    ramping: {
      executor: "ramping-arrival-rate",
      startRate: 20,// Start with 20 requests per second
      timeUnit: "1s",// Start with 20 requests per second
      preAllocatedVUs: 100,// Pre-allocate 100 VUs for the test
      maxVUs: 100,// Maximum VUs allowed during the test
      stages: [
        { duration: "5s", target: 100 },// ramp up to 100 RPS in 5s
        { duration: "10s", target: 100 },// hold at 100 RPS for 10s
        { duration: "5s", target:20},// ramp down to 20 RPS in 5s
      ],
    },
  },
    cloud: {
    // Project: Default project
    projectID: 6417522,
    // Test runs with the same name groups test runs together.
    name: 'CloudTest'
  }
};

export default function () {
  let res=http.get("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  check(res, {
    "status code is 200": (r) => r.status === 200,
  });
  sleep(0.4); // Sleep to simulate user think time
}
