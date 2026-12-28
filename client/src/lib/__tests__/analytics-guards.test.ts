import { describe, expect, it } from "vitest";
import { isProductionHost } from "../posthog";
import { isDuplicateClick } from "../analytics";

describe("isProductionHost", () => {
  it("counts only the live site", () => {
    expect(isProductionHost("winzenburg.com")).toBe(true);
    expect(isProductionHost("www.winzenburg.com")).toBe(true);
    expect(isProductionHost("localhost")).toBe(false);
    expect(isProductionHost("127.0.0.1")).toBe(false);
    expect(isProductionHost("deploy-preview-12--winzenburg.netlify.app")).toBe(false);
    expect(isProductionHost("clients.winzenburg.com")).toBe(false);
  });
});

describe("isDuplicateClick", () => {
  it("drops the second report of the same click", () => {
    const url = `https://example.com/${Math.random()}`;
    expect(isDuplicateClick("external_link_click", url)).toBe(false);
    expect(isDuplicateClick("external_link_click", url)).toBe(true);
    expect(isDuplicateClick("cta_click", url)).toBe(false);
  });
});
