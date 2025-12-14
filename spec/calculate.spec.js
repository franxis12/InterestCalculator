const { calculateTotal } = require("../app.js");

describe("calculateTotal", function () {
  it("calculates total for 122, 12%, 2 years", function () {
    expect(calculateTotal(122, 12, 2)).toBe(151.28);
  });

  it("calculates total for 1000, 5%, 2 years", function () {
    expect(calculateTotal(1000, 5, 2)).toBe(1100.0);
  });
});