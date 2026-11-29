const {test}=require('node:test');
const assert=require('node:assert/strict');
const ts=require('typescript');
const fs=require('node:fs');
const Module=require('node:module');
const path=require('node:path');
const filename=path.resolve(__dirname,'../utils/domain.ts');
const compiled=ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
const mod=new Module(filename,module);mod.filename=filename;mod._compile(compiled,filename);
const {ingredients,steps,validateProduct,addIngredients}=mod.exports;
test('ingredient parser skips blank and null values, trims measurements',()=>{
  assert.deepEqual(ingredients({strIngredient1:' Rice ',strMeasure1:' 100 g ',strIngredient2:null,strIngredient3:'  ',strIngredient20:'Salt'}),[{name:'Rice',amount:'100 g'},{name:'Salt',amount:''}]);
});
test('step parser preserves paragraphs, splits prose, handles missing data',()=>{
  assert.deepEqual(steps('Mix.\r\n\r\nBake.'),['Mix.','Bake.']);assert.deepEqual(steps('Mix. Bake.'),['Mix.','Bake.']);assert.deepEqual(steps('   '),[]);
});
test('form validation rejects empty and too-long input',()=>{
  assert.ok(validateProduct(' ','1'));assert.ok(validateProduct('A',''));assert.ok(validateProduct('a'.repeat(61),''));assert.ok(validateProduct('Rice','a'.repeat(41)));assert.equal(validateProduct(' Rice ','100 g'),null);
});
test('shopping merge deduplicates exact ingredient and amount, preserves checked state',()=>{
  const existing=[{id:'1',name:'Rice',amount:'100 g',checked:true}];const next=addIngredients(existing,[{name:'rice ',amount:'100 G'},{name:'Rice',amount:'200 g'},{name:'Salt',amount:''},{name:' ',amount:''}]);assert.equal(next.length,3);assert.equal(next[0].checked,true);assert.equal(next[1].checked,false);assert.equal(existing.length,1);assert.equal(new Set(next.map(x=>x.id)).size,3);
});
