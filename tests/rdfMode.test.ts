import { describe, it, expect } from "vitest";

import { nextMode } from "$lib/views/resource/rdfMode";

describe("nextMode", () => {
  it("cycles hover → always → off → hover", () => {
    expect(nextMode("hover")).toBe("always");
    expect(nextMode("always")).toBe("off");
    expect(nextMode("off")).toBe("hover");
  });
});
