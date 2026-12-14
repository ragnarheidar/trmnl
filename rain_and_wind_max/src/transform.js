function transform(input) {
  const stations = Array.isArray(input) ? input : Object.values(input)[0];

  const sorted_r = stations
    .filter(s => s.r !== null && s.r !== undefined)
    .sort((a, b) => b.r - a.r);

  const sorted_fx = stations
    .filter(s => s.fx !== null && s.fx !== undefined)
    .sort((a, b) => b.fx - a.fx);

  const top6_r = sorted_r.slice(0, 6).map(s => ({ name: s.name, r: s.r }));
  const top6_fx = sorted_fx.slice(0, 6).map(s => ({ name: s.name, fx: s.fx }));

  return {
    data: {
      top6_r,
      top6_fx
    }
  };
}