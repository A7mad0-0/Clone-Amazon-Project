import { formatCurrency } from "../../scripts/utils/money.js";

// function provide by jasmine to
//  to name the test suite && you can use --describe inside describe--
describe("test suite : formatCurrency", () => {
  //it() -> fun to  create tests
  it(" It converts cents into dollars", () => {
    //expect -> fun works like if statement && gives and objects to use
    expect(formatCurrency(2095)).toEqual("20.95"); // -> expect this toEqual this
  });

  it(" It works with 0", () => {
    expect(formatCurrency(0)).toEqual("0.00");
  });

  it(" It round up to the nearest cent ", () => {
    expect(formatCurrency(2000.5)).toEqual("20.01");
  });

  it(" It test with a negative number", () => {
    expect(formatCurrency(-499)).toEqual("4.99");
  });
});
