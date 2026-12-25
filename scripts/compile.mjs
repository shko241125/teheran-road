import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
execFileSync(
  existsSync('.tools/rust/bin/rustc') ? '.tools/rust/bin/rustc' : 'rustc',
  [
    'sim/core.rs',
    '--crate-type=cdylib',
    '--target=wasm32-unknown-unknown',
    '-C',
    'opt-level=3',
    '-C',
    'panic=abort',
    '-C',
    'strip=symbols',
    '-o',
    'src/sim.wasm',
  ],
  { stdio: 'inherit' }
)
