import http from "k6/http";
import { check } from "k6";

export let options = {
  vus: 5,
  duration: "5s",
  thresholds: {
    http_req_duration: ["avg<200","p(95)<500"],// Average response time should be less than 200ms, 95th percentile less than 500ms
    http_req_failed: ["rate<0.01"],// Less than 1% of requests should fail
    checks: ["rate>0.99"],// At least 99% of checks should pass
  },
};

export default function () {
  let res = http.get("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
  check(res, { "status is 200": (r) => r.status === 200 });
}
