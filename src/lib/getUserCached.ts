import {cache} from "react";
import { getUser } from "./auth/getUser";

export const getUserCached = cache(async () => {
  return await getUser();
});
