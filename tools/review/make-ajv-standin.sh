#!/bin/sh
# Use ONLY when `npm install` is impossible (no network). Creates a stand-in for the ajv packages under
# node_modules/ (git-ignored) that accepts every schema, so that the repository's graph and reference
# checks can run. JSON Schema itself must then be checked with tools/review/check-proposals.py.
# Say plainly in every report that the stand-in was used.
set -e
[ -d node_modules/ajv/lib ] && { echo "Real ajv is installed; nothing to do."; exit 0; }
mkdir -p node_modules/ajv/dist node_modules/ajv-formats
cat > node_modules/ajv/package.json <<'J'
{"name":"ajv","version":"0.0.0-stub","type":"module","exports":{"./dist/2020.js":"./dist/2020.js",".":"./dist/2020.js"}}
J
cat > node_modules/ajv/dist/2020.js <<'J'
// Local stub: JSON Schema is checked separately with Python jsonschema. Lets the repository's graph checks run.
export default class Ajv2020{constructor(){this.s=new Map();this.errors=null;}
 addSchema(s,k){const add=x=>this.s.set(k||x.$id,x);Array.isArray(s)?s.forEach(add):add(s);return this;}
 compile(){const f=()=>true;f.errors=null;return f;}
 getSchema(){const f=()=>true;f.errors=null;return f;}
 validate(){return true;}
 errorsText(){return '';}
 addFormat(){return this;} addKeyword(){return this;}}
J
cat > node_modules/ajv-formats/package.json <<'J'
{"name":"ajv-formats","version":"0.0.0-stub","type":"module","exports":{".":"./index.js"}}
J
echo 'export default function addFormats(a){return a;}' > node_modules/ajv-formats/index.js
echo "Stand-in created."
