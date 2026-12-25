import {test, expect} from 'vitest';
import React from 'react';
import {renderToStaticMarkup as html} from 'react-dom/server';
import {Step,Tabs} from './Guide';
test('step has its number and explanation',()=>{
  const out=html(<Step number={2} title="Check" body="Read back"/>);
  expect(out).toContain('02'); expect(out).toContain('Read back');
});
test('only the selected tab is current',()=>{
  const out=html(<Tabs active="recover"/>);
  expect(out.match(/aria-current/g)).toHaveLength(1);
  expect(out).toContain('href="#/recover" aria-current="page"');
});
