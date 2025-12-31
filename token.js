import { AccessToken } from "livekit-server-sdk";

export function createToken(identity) {
  const token = new AccessToken("devkey", "secret", { identity });
  token.addGrant({ roomJoin: true, room: "real-estate-room" });
  return token.toJwt();
}
