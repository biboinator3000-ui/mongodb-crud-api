// სადემონსტრაციო მონაცემების დამატება API-ს გავლით (სერვერი უნდა იყოს გაშვებული: npm start)
// გაშვება: node seed.js
const BASE = `http://localhost:${process.env.PORT || 3001}/api`;

async function api(method, url, body) {
  const res = await fetch(BASE + url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  console.log(`${method.padEnd(6)} ${url.padEnd(40)} → ${res.status} ${data.message || ''}`);
  if (!res.ok) throw new Error(JSON.stringify(data));
  return data;
}

(async () => {
  // POST — მომხმარებლები
  const { user: nino } = await api('POST', '/users', { firstName: 'ნინო', lastName: 'ბერიძე', age: 22, position: 'Frontend Developer', email: 'nino@example.com' });
  const { user: giorgi } = await api('POST', '/users', { firstName: 'გიორგი', lastName: 'კაპანაძე', age: 25, position: 'Backend Developer', email: 'giorgi@example.com' });
  const { user: temp } = await api('POST', '/users', { firstName: 'დროებითი', lastName: 'მომხმარებელი', email: 'temp@example.com' });

  // POST — პროექტები
  const { project: portfolio } = await api('POST', '/projects', { title: 'პორტფოლიო საიტი', description: 'პირადი პორტფოლიო', owner: nino._id, technologies: ['html', 'css', 'js'] });
  const { project: shop } = await api('POST', '/projects', { title: 'ონლაინ მაღაზია', description: 'E-commerce API', owner: giorgi._id, technologies: ['node', 'express', 'mongodb'] });

  // POST — დავალებები
  const { task: t1 } = await api('POST', '/tasks', { title: 'დიზაინის მომზადება', priority: 'high', project: portfolio._id, assignee: nino._id });
  await api('POST', '/tasks', { title: 'API-ს დაწერა', priority: 'high', project: shop._id, assignee: giorgi._id, dueDate: '2026-12-10' });
  await api('POST', '/tasks', { title: 'README-ს დაწერა', priority: 'low', project: shop._id, assignee: nino._id });

  // PATCH — ნაწილობრივი განახლება
  await api('PATCH', `/users/${nino._id}`, { age: 23 });
  await api('PATCH', `/tasks/${t1._id}`, { completed: true });
  await api('PATCH', `/projects/${shop._id}`, { status: 'active' });

  // PUT — სრული ჩანაცვლება
  await api('PUT', `/projects/${portfolio._id}`, { title: 'პორტფოლიო საიტი v2', description: 'განახლებული პორტფოლიო', status: 'completed', owner: nino._id, technologies: ['react', 'css'] });

  // DELETE — წაშლა
  await api('DELETE', `/users/${temp._id}`);

  console.log('\nმზადაა. ნახეთ: http://localhost:3001/api/users , /api/projects , /api/tasks');
})().catch((e) => { console.error('შეცდომა:', e.message); process.exit(1); });
