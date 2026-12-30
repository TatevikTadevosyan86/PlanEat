import { it, expect } from 'vitest'
import { testTarget } from '../helpers/dbHelper.js'

it('allows only local test database names without alternate hosts or options', () => {
  expect(testTarget('mongodb://localhost:27017/planeat_test').name).toBe('planeat_test')
  for (const uri of [undefined, 'mongodb://127.0.0.1:27017/planeat',
    'mongodb+srv://example.invalid/planeat_test', 'mongodb://example.invalid:27017/planeat_test',
    'mongodb://localhost:27017/planeat_test?replicaSet=other']) {
    expect(() => testTarget(uri)).toThrow()
  }
})
