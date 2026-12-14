function transform(input) {
  const stations = Array.isArray(input) ? input : Object.values(input)[0];
  const sorted_tx = stations
    .filter(s => s.tx !== null)
    .sort((a, b) => b.tx - a.tx);
  const sorted_tn = stations
    .filter(s => s.tn !== null)
    .sort((a, b) => a.tn - b.tn);
  const top6 = sorted_tx.slice(0, 6).map(s => ({ name: s.name, tx: s.tx }));
  const bottom6 = sorted_tn.slice(0, 6).map(s => ({ name: s.name, tn: s.tn }));
  return {
    data: {
      top6,
      bottom6
    }
  };
}