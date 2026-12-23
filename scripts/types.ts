// Writes src/schema.ts from the OpenAPI document. Run: node scripts/types.ts <address or file>
import { readFile, writeFile } from 'node:fs/promises';

type Json = Record<string, any>;

const doc = (text: string | undefined, indent = '') => (text ? `${indent}/** ${text.replaceAll('*/', '')} */\n` : '');
const key = (name: string) => (/^[A-Za-z_]\w*$/.test(name) ? name : JSON.stringify(name));

function typeOf(s: Json, indent: string): string {
  if (s.$ref) return s.$ref.split('/').at(-1);
  if ('const' in s) return JSON.stringify(s.const);
  if (s.enum) return s.enum.map((v: unknown) => JSON.stringify(v)).join(' | ');
  if (s.anyOf || s.oneOf) return [...new Set((s.anyOf ?? s.oneOf).map((x: Json) => typeOf(x, indent)))].join(' | ');
  if (s.allOf) return s.allOf.map((x: Json) => typeOf(x, indent)).join(' & ');
  const one = (type: string): string => {
    if (type === 'integer') return 'number';
    if (type === 'array') return `Array<${s.items ? typeOf(s.items, indent) : 'unknown'}>`;
    if (type === 'object') return s.properties ? fields(s, indent) : `Record<string, ${s.additionalProperties ? typeOf(s.additionalProperties, indent) : 'unknown'}>`;
    return ['string', 'number', 'boolean', 'null'].includes(type) ? type : 'unknown';
  };
  return s.type ? [s.type].flat().map(one).join(' | ') : 'unknown';
}

function fields(s: Json, indent: string): string {
  const inner = `${indent}  `;
  const lines = Object.entries(s.properties as Json).map(([name, value]) =>
    `${doc(value.description, inner)}${inner}${key(name)}${s.required?.includes(name) ? '' : '?'}: ${typeOf(value, inner)};\n`);
  return lines.length ? `{\n${lines.join('')}${indent}}` : 'Record<string, never>';
}

function paramType(p: Json): string {
  const values = p.schema.enum as string[] | undefined;
  if (values?.join() === 'true,false') return 'boolean';
  if (values || p.schema.type !== 'string') return typeOf(p.schema, '');
  return /comma/i.test(p.description ?? '') ? 'string | readonly string[]' : 'string';
}

/** The one kind a path serves, read from its example. */
function kindOf(op: Json, path: string): string | null {
  if (/^\/v1\/(entities|changes)/.test(path) || !/^(list|get)_/.test(op.operationId)) return null;
  const data = op.responses['200'].content['application/json'].example?.data;
  return (Array.isArray(data) ? data[0] : data)?.kind ?? null;
}

export function schemaFile(spec: Json): string {
  const schemas = Object.entries(spec.components.schemas as Json).filter(([name]) => !/Webhook|AccountError/.test(name));
  const types = schemas.map(([name, s]) => `${doc(s.description)}export type ${name} = ${typeOf(s, '')};\n`);
  const names = new Set(schemas.map(([name]) => name));
  const paths = Object.entries(spec.paths as Json).filter(([, item]) => item.get && !item.get.tags.includes('Webhooks')).map(([path, { get: op }]) => {
    const list = op.responses['200'].content['application/json'].schema;
    const kind = kindOf(op, path);
    const result = kind && names.has(`Attrs_${kind}`) ? `OfKind<${typeOf(list, '')}, ${JSON.stringify(kind)}, Attrs_${kind}>` : typeOf(list, '');
    const params = op.parameters.map((p: Json) => `${doc(p.description, '      ')}      ${key(p.name)}${p.required ? '' : '?'}: ${paramType(p)};\n`);
    return `${doc(op.summary, '  ')}  ${JSON.stringify(path)}: {\n    params: ${params.length ? `{\n${params.join('')}    }` : 'Record<string, never>'};\n    result: ${result};\n  };\n`;
  });
  return [
    '// Made by scripts/types.ts from the OpenAPI document. Do not edit.\n',
    ...types,
    `/** An answer of an endpoint that serves one kind, with the attributes of that kind. */
export type OfKind<Answer, Kind extends string, Attrs> = Answer extends { data: Array<infer Item> }
  ? Omit<Answer, 'data'> & { data: Array<Omit<Item, 'kind' | 'attrs'> & { kind?: Kind; attrs?: Attrs }> }
  : Answer extends { data: infer Item } ? Omit<Answer, 'data'> & { data: Omit<Item, 'kind' | 'attrs'> & { kind?: Kind; attrs?: Attrs } } : never;\n`,
    `/** Every address of the API with its parameters and its answer. */\nexport interface Paths {\n${paths.join('')}}\n`,
  ].join('\n');
}

if (import.meta.main) {
  const from = process.argv[2];
  if (!from) throw new Error('Name the address or the file of the OpenAPI document.');
  const text = /^https?:/.test(from) ? await (await fetch(from)).text() : await readFile(from, 'utf8');
  await writeFile(new URL('../src/schema.ts', import.meta.url), schemaFile(JSON.parse(text)));
}
