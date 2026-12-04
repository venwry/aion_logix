import {generateSales} from './generate-sales.js';
import {isDeepStrictEqual} from 'node:util';
import {validateProductPricing} from './validate-product-pricing.js';
import {validateManufacturingCosts,validateRamScenarios} from './validate-manufacturing-costs.js';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {resolvePoint} from '../code/temporal.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const ajv=new Ajv2020({allErrors:true,strict:false});addFormats(ajv);
const check=ajv.compile(JSON.parse(fs.readFileSync(path.join(root,'schemas/calculation/annual_sales.schema.json'))));
const checkValuations = ajv.compile(JSON.parse(fs.readFileSync(path.join(root,'schemas/calculation/company_equity_valuation.schema.json'))));
function validateValuations(document,records) {
 const errors=[], seen=new Set(), ids=new Set();
 if (!checkValuations(document)) return {errors:[ajv.errorsText(checkValuations.errors)],warnings:[]};
 for (const v of document.company_equity_valuation) {
  const key=[v.company_id,v.occasion,v.as_of].join('/');
  if (seen.has(key) || ids.has(v.id)) errors.push(v.id+': duplicate valuation');
  seen.add(key);ids.add(v.id);
  if (records.get(v.company_id)?.kind!=='organisation') errors.push(v.id+': unknown company');
  for (const id of v.source_ids) if (!records.has(id)) errors.push(v.id+': unknown source '+id);
  if ((v.occasion==='mid_year'&&!v.as_of.endsWith('-06-30'))||(v.occasion==='year_end'&&!v.as_of.endsWith('-12-31'))) errors.push(v.id+': inconsistent period end');
 }
 return {errors,warnings:[]};
}
export function validateAnnualSales(document,records){
 const errors=[],warnings=[];
 if(!check(document))return {errors:check.errors.map(e=>e.instancePath+': '+e.message),warnings};
 const ids=new Set(),scopes=new Set(),units=new Map();
 for(const row of document.annual_sales){
  const fail=text=>errors.push(row.id+': '+text),product=records.get(row.product_id);
  if(ids.has(row.id))fail('duplicate id');ids.add(row.id);
  if(!product||!['product','external_product'].includes(row.product_id.split('.')[0]))fail('unknown product '+row.product_id);
  const scope=JSON.stringify([row.scenario?.trim()||'baseline',row.product_id,row.year,row.geography.trim(),row.segment.trim()]);
  if(scopes.has(scope))fail('duplicate product/year/geography/segment/scenario');scopes.add(scope);
  if(units.has(row.product_id)&&units.get(row.product_id)!==row.unit)fail('inconsistent unit for product');units.set(row.product_id,row.unit);
  if(row.low_units!==undefined&&!(row.low_units<=row.estimated_units&&row.estimated_units<=row.high_units))fail('require low_units <= estimated_units <= high_units');
  const release=product?.release||resolvePoint(records.get(product?.launch_event_id)?.time,records)?.value;
  if(release&&row.year<Number(release.slice(0,4))&&(row.high_units??row.estimated_units)>0)warnings.push(row.id+': positive sales before known release '+release+'; reassess the scenario.');
 }
 return {errors,warnings};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const records=new Map(fs.readdirSync(path.join(root,'data_foundation')).filter(f=>f.endsWith('.json')).flatMap(f=>Object.values(JSON.parse(fs.readFileSync(path.join(root,'data_foundation',f)))).flat()).map(r=>[r.id,r]));
 const file=process.argv[2]||path.join(root,'data_calculation/annual_sales.json');
 const document=JSON.parse(fs.readFileSync(file));
 const assumptions=JSON.parse(fs.readFileSync(path.join(root,'data_calculation/manufacturing_cost_assumptions.json')));
 const result=document.company_equity_valuation?validateValuations(document,records):document.manufacturing_costs?validateManufacturingCosts(document,assumptions,records):document.dates&&document.scope?validateRamScenarios(document,assumptions,records):validateAnnualSales(document,records);
 if(!process.argv[2]){const costs=validateManufacturingCosts(JSON.parse(fs.readFileSync(path.join(root,'data_calculation/manufacturing_costs.json'))),JSON.parse(fs.readFileSync(path.join(root,'data_calculation/manufacturing_cost_assumptions.json'))),records);result.errors.push(...costs.errors);result.warnings.push(...costs.warnings);}
 if(!process.argv[2]){
  result.errors.push(...validateValuations(JSON.parse(fs.readFileSync(path.join(root,'data_calculation/company_equity_valuation.json'))),records).errors);
  const expected=generateSales();
  const saved=JSON.parse(fs.readFileSync(path.join(root,'data_calculation/sales_forecast.json')));
  if(!isDeepStrictEqual(expected.annual_sales,document.annual_sales)||!isDeepStrictEqual(expected.forecast,saved))result.errors.push('Sales estimates differ from current scenario inputs; run npm run calculate:sales.');
 }
 if(!process.argv[2])result.errors.push(...validateRamScenarios(JSON.parse(fs.readFileSync(path.join(root,'data_calculation/ram_cost_scenarios.json'))),assumptions,records).errors);
 if(!process.argv[2])result.errors.push(...validateProductPricing());
 for(const warning of result.warnings)console.warn(warning);
 if(result.errors.length){console.error(result.errors.join('\n'));process.exitCode=1;}else console.log('Validated calculation datasets (outside foundation authorization).');
}
