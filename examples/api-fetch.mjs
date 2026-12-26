// Fetch live 2027 affiliate earnings & EPC rankings with zero API key
const niche = process.argv[2] || "saas";
const traffic = process.argv[3] || "25000";
const url = `https://bestaffiliateprograms.cc/api/widgets/commission-comparator?niche=${encodeURIComponent(niche)}&traffic=${encodeURIComponent(traffic)}&limit=6`;

const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();

console.log(`${data.nicheLabel} (${data.benchmark.headlineStat} across ${data.benchmark.countedPrograms} programs)`);
for (const p of data.programs) {
  console.log(`- ${p.name} (${p.commission}, ${p.cookie} cookie): $${p.estimatedEpcUsd.toFixed(2)} EPC | $${p.total12mUsd.toLocaleString("en-US")} / 12 mo -> ${p.programUrl}`);
}
