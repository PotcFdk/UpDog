import { writeFileSync } from 'fs';
import { compileFromFile } from 'json-schema-to-typescript'

compileFromFile('data.schema.json')
  .then(ts => writeFileSync('data.d.json.ts', ts.concat('export declare const list: UpDogDataJson["list"];')))
