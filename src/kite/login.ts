import { KiteConnect } from "kiteconnect";
import { ENV } from "../config/env";

const kite = new KiteConnect({ api_key: ENV.KITE_API_KEY });

console.log("Login URL:");
console.log(kite.getLoginURL());

console.log(
  "\nAfter login, copy request_token and generate access token manually.",
);
console.log("Access token expires daily.");
