import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

test('4 div 2 is 2 -- success', () => {
    const expected = 2;
    const got = mut.div(4,2);
    expect(got).toBe(expected);
})

test('div by 0 is infinity -- success', () => {
    const expected = Infinity;
    const got = mut.div(4,0);
    expect(got).toBe(expected);
})

test('div 0 is 0 -- success', () => {
    const expected = 0;
    const got = mut.div(0,4);
    expect(got).toBe(expected);
})

test('div by negative num -- success', () => {
    const expected = -1;
    const got = mut.div(3,-3);
    expect(got).toBe(expected);
})

test('empty string is false', () => {
    const got = mut.containsNumbers("");
    expect(got).toBeFalsy();
})

test('string with no numbers is false', () => {
    const got = mut.containsNumbers("hi");
    expect(got).toBeFalsy();
})

test('string with numbers is true', () => {
    const got = mut.containsNumbers("hi3");
    expect(got).toBeTruthy();
})

test('string with numbers is true', () => {
    const got = mut.containsNumbers("0");
    expect(got).toBeTruthy();
})

test('string with numbers is true', () => {
    const got = mut.containsNumbers("03");
    expect(got).toBeTruthy();
})

test('passing string with 1 is true', () => {
    const got = mut.containsNumbers("1");
    expect(got).toBeTruthy();
})

test('passing string with space should be false', () => {
    const got = mut.containsNumbers(" ");
    expect(got).toBeFalsy();
})