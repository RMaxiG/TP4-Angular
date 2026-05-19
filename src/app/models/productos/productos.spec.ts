import { Productos } from "./productos";

¿

describe('Productos', () => {
  it('should create an instance', () => {
    expect(new Productos("---","---","---",0,0)).toBeTruthy();
  });
});
