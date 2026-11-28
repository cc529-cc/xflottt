// @ts-check
import { appRoot } from "@prisma/composer";
import aiVirtualPhoneService from "./service.mjs";

export default appRoot("xflottt", ({ provision }) => {
  provision(aiVirtualPhoneService, { id: "aivirtualphone" });
});
