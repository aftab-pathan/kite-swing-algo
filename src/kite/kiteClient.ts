import { KiteConnect } from "kiteconnect";
import { ENV } from "../config/env";

export const kite = new KiteConnect({
  api_key: ENV.KITE_API_KEY,
});

kite.setAccessToken(ENV.KITE_ACCESS_TOKEN);
