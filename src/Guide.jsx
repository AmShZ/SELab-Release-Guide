import React from 'react';

export const entries = [
  {slug:'verify', name:'Verify', title:'Catch a change before it ships.', body:'Lint and both test suites run independently. All three have to pass before a container can be built.',
    checks:[['Java + PostgreSQL','Persist a user through JPA. Read the same row through SQL to test the mapping.'],['Browser + API','Create a draft, reopen it, change its title and delete it. Reload to confirm the change persisted.']]},
  {slug:'publish', name:'Publish', title:'Build once. Keep the same bytes.', body:'Buildx exports two images to a single archive. The publishing job loads that archive and pushes the same images produced by the build job.',
    checks:[['Commit tag','Use the revision to identify the backend and web images as a pair.'],['Moving tag','The latest tag tracks a successful push. Deployment can still fail afterwards.']]},
  {slug:'recover', name:'Recover', title:'Verify the data after rollback.', body:'A running process can still fail to serve users. Check all three replicas and the response through the public proxy.',
    checks:[['Before a change','Keep both healthy image tags and the database host. Record the identifier of a draft.'],['After a failure','Restore both tags, then check the response version and read the original draft. Leave the deployment red.']]}
];
export function Step({number,title,body}) {
  return <article><span>0{number}</span><div><h2>{title}</h2><p>{body}</p></div></article>;
}
export function Tabs({active}) {
  return <nav>{entries.map(e=><a href={'#/'+e.slug} key={e.slug} aria-current={active===e.slug?'page':undefined}>{e.name}</a>)}</nav>;
}
export function Guide({slug}) {
  const entry=entries.find(e=>e.slug===slug) || entries[0];
  return <main>
    <header><strong>SE LAB / RELEASE NOTES</strong><Tabs active={entry.slug}/></header>
    <section><small>FIELD GUIDE &nbsp; / &nbsp; 0{entries.indexOf(entry)+1}</small><h1>{entry.title}</h1><p>{entry.body}</p></section>
    {entry.checks.map(([title,body],i)=><Step key={title} title={title} body={body} number={i+1}/>)}
    <footer><a href="https://github.com/AmShZ/SELab-Fall-2026-Experiments/actions">Explore the CI/CD run history ↗</a></footer>
  </main>;
}
