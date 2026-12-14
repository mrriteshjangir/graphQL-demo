const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const wait = ms => new Promise(r => setTimeout(r, ms));
const server = spawn('npm', ['start'], { stdio: 'inherit' });
(async () => {
 try {
  let ready = false;
  for (let i=0;i<60;i++) { try { const r=await fetch('http://127.0.0.1:8082/'); if(r.ok){ready=true;break;} } catch {} await wait(1000); }
  assert.ok(ready, 'GraphQL server did not start');
  const query = async query => (await fetch('http://127.0.0.1:8082/graphql',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query})})).json();
  assert.equal((await query('{getCourse(id:"__proto__"){id}}')).data.getCourse,null);
  const created=await query('mutation{createCourse(input:{courseName:"CI example",price:1,teachingAssists:[]}){id courseName price}}');
  assert.ok(!created.errors); assert.ok(created.data.createCourse.id);
  const fetched=await query('{getCourse(id:'+JSON.stringify(created.data.createCourse.id)+'){courseName price}}');
  assert.equal(fetched.data.getCourse.courseName,'CI example'); assert.equal(fetched.data.getCourse.price,1);
  assert.ok((await query('mutation{createCourse{ id }}')).errors);
  console.log('PASS: actual GraphQL query/mutation HTTP behavior');
 } finally { server.kill('SIGTERM'); }
})().catch(()=>{ console.error('GraphQL integration check failed'); process.exitCode=1; });
