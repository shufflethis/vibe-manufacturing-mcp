#!/usr/bin/env node
/**
 * Read-only smoke test against the live Vibe Manufacturing hosted MCP server.
 * Zero external dependencies (requires Node.js 18+).
 *
 * Usage:
 *   node examples/smoke-test.mjs
 */

const ENDPOINT = process.env.VIBE_MCP_URL || 'https://vibe-manufacturing.com/api/mcp';

async function rpc(method, params = {}, id = 1) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      accept: 'application/json, text/event-stream',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} on ${method}: ${await res.text()}`);
  }
  const json = await res.json();
  if (json.error) {
    throw new Error(`MCP error on ${method}: ${JSON.stringify(json.error)}`);
  }
  return json.result;
}

async function main() {
  console.log(`Testing MCP endpoint: ${ENDPOINT}\n`);

  const init = await rpc(
    'initialize',
    {
      protocolVersion: '2025-06-18',
      capabilities: {},
      clientInfo: { name: 'vibe-manufacturing-smoke-test', version: '1.2.0' },
    },
    1,
  );
  console.log(
    `1. initialize OK -> ${init.serverInfo?.name} v${init.serverInfo?.version} (protocol ${init.protocolVersion})`,
  );

  const list = await rpc('tools/list', {}, 2);
  const tools = list.tools || [];
  console.log(`2. tools/list OK -> ${tools.length} live tools available`);
  if (tools.length < 28) {
    throw new Error(`Expected >= 28 live tools, got ${tools.length}`);
  }

  const dfm = await rpc(
    'tools/call',
    {
      name: 'check_design',
      arguments: {
        process: 'laser-cutting',
        params: { thickness_mm: 2, hole_diameter_mm: 1, slot_width_mm: 3 },
      },
    },
    3,
  );
  const dfmText = dfm.content?.[0]?.text || '';
  console.log(`3. check_design OK -> returned ${dfmText.length} chars (read-only DFM check)`);

  const match = await rpc(
    'tools/call',
    {
      name: 'match_manufacturers',
      arguments: {
        process: 'cnc-machining',
        materials: ['aluminium'],
        manufacturing_country: 'US',
        quantity: 25,
        file_formats: ['step'],
        limit: 3,
      },
    },
    4,
  );
  const matchText = match.content?.[0]?.text || '';
  console.log(`4. match_manufacturers OK -> returned ${matchText.length} chars (US CNC sample)`);

  if (init.capabilities?.resources) {
    const resList = await rpc('resources/list', {}, 5);
    const resources = resList.resources || [];
    if (resources.length < 6) {
      throw new Error(`Expected >= 6 live resources, got ${resources.length}`);
    }
    console.log(`5. resources/list OK -> ${resources.length} native resources`);

    const promptList = await rpc('prompts/list', {}, 6);
    const prompts = promptList.prompts || [];
    if (prompts.length < 4) {
      throw new Error(`Expected >= 4 live prompts, got ${prompts.length}`);
    }
    console.log(`6. prompts/list OK -> ${prompts.length} native prompts`);

    const pricing = await rpc('tools/call', { name: 'get_pricing', arguments: { audience: 'all' } }, 7);
    const pricingData = JSON.parse(pricing.content?.[0]?.text || '{}');
    if (pricingData.order_commission_percent !== 0) {
      throw new Error('Unexpected get_pricing payload');
    }
    console.log(`7. get_pricing OK -> 0% commission, ${pricingData.manufacturers?.free_standard_queue?.queue_days}d free queue`);

    const cmp = await rpc(
      'tools/call',
      {
        name: 'compare_manufacturing_processes',
        arguments: { family: 'plastic-housing', quantity: 500, stability: 'frozen' },
      },
      8,
    );
    const cmpData = JSON.parse(cmp.content?.[0]?.text || '{}');
    if (!cmpData.recommended?.id) {
      throw new Error('Unexpected compare_manufacturing_processes payload');
    }
    console.log(`8. compare_manufacturing_processes OK -> recommended ${cmpData.recommended.id}`);
  } else {
    console.log('5. (v1.2.0 resources/prompts pending server deploy)');
  }

  console.log('\nAll read-only smoke checks passed.');
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
