import { Capitalize } from './uppercase.pipe';

describe('Capitalize', () => {
  it('create an instance', () => {
    const pipe = new Capitalize();
    expect(pipe).toBeTruthy();
  });
});
