import test from 'node:test';
import assert from 'node:assert/strict';
import {star,annual,monthly,daily,energyGraph} from './engine.mjs';
test('reference example',()=>{const dob='14.07.1994';assert.deepEqual(star(dob).points,[14,7,5,8,7]);assert.equal(star(dob).mission,5);assert.equal(annual(dob,2024).yearArcana,11);assert.equal(annual(dob,2024).previousYearArcana,10);assert.equal(monthly(dob,2024,8).monthArcana,19);assert.equal(daily(dob,2024,8,8).arcana,9);assert.equal(energyGraph(dob,17,23).code,'2805558');assert.equal(energyGraph(dob,24,24).points[0].value,2);});
test('birthday boundary',()=>{assert.deepEqual(daily('14.07.1994',2024,7,13).annualPhase,{active:10,positiveOnly:11});assert.deepEqual(daily('14.07.1994',2024,7,14).annualPhase,{active:11});assert.equal(annual('29.02.2000',2027).birthday,'2027-02-28');});
test('calendar and validation',()=>{assert.equal(monthly('14.07.1994',2024,2).days.length,29);assert.equal(monthly('14.07.1994',2027,2).days.length,28);assert.equal(star('31.01.1990').points[0],4);for(const d of ['31.02.1990','29.02.2001','00.01.1990'])assert.throws(()=>star(d));});
