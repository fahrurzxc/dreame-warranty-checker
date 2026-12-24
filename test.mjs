import assert from "node:assert/strict"
import {estimate,verifiedCode} from "./src/warranty.ts"
const now=new Date("2026-12-23T10:00Z")
const check=sn=>verifiedCode(sn,now)
const sample=check("W0000D55BSG0000000")
const result=estimate([{production_iso:sample.iso}],now)
assert.equal(result.start,Date.UTC(2025,7,11))
assert.equal(result.end,Date.UTC(2027,7,11))
assert.equal(result.remaining,231)
assert.deepEqual(check("w0000d55bsg000000000000"),sample)
for(const sn of ["","W00005521SG0000000","W0000D55ISG0000000","W0000D751SG0000000"])assert.equal(check(sn),null)
assert.equal(estimate([{production_iso:"2023-11-30"}],now).end,Date.UTC(2026,1,28))
assert.equal(estimate([{production_iso:sample.iso}],new Date("2027-08-11T17:00Z")).status,"Garansi berakhir")
console.log("OK")