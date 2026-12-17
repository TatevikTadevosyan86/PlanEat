// Local recipe editor helpers. Quantities are normalized only when planning.
const cookbook = (() => {
  const units = {
    g: ['g', 1],
    kg: ['g', 1000],
    ml: ['ml', 1],
    dl: ['ml', 100],
    l: ['ml', 1000],
    tsk: ['ml', 5],
    msk: ['ml', 15],
    st: ['st', 1],
  }
  function ingredient(raw) {
    const line = raw
      .trim()
      .replace(/^[-•*]\s*/, '')
      .replace('½', ' 1/2')
      .trim()
    const m = line.match(
      /^(?:(\d+)\s+)?(\d+(?:[.,]\d+)?)(?:\/(\d+))?\s*(?:(kg|g|ml|dl|l|tsk|msk|st)\.?\s+)?([a-zåäöé][^<>|]*)$/i
    )
    if (!m || (m[1] && !m[3])) return null
    const amount =
      Number(m[1] || 0) + Number(m[2].replace(',', '.')) / Number(m[3] || 1)
    if (!(amount > 0 && amount <= 100000)) return null
    const unit = (m[4] || 'st').toLowerCase()
    const name = m[5].trim().toLowerCase()
    return { name: name[0].toUpperCase() + name.slice(1), unit, q: amount }
  }
  function parse(text) {
    const lines = text
      .split(/\r?\n/)
      .map((x) => x.trim())
      .filter(Boolean)
    const result = {
      title: (lines.shift() || '').replace(/^recept:\s*/i, ''),
      servings: '',
      minutes: '',
      items: [],
      steps: '',
      privacy: 0,
    }
    let cooking = false
    for (const line of lines) {
      if (
        /^(gör så här|instruktioner|tillagning|steg för steg)\s*:?$/i.test(line)
      ) {
        cooking = true
        continue
      }
      if (!cooking) {
        const servings = line.match(
          /^(?:portioner:\s*)?(\d+)\s*(?:portioner|port\.?|personer)$/i
        )
        const minutes = line.match(/^(?:tid:\s*)?(\d+)\s*min(?:uter)?\.?$/i)
        if (servings) {
          result.servings = servings[1]
          continue
        }
        if (minutes) {
          result.minutes = minutes[1]
          continue
        }
        if (/^ingredienser\s*:?$/i.test(line)) continue
        if (
          !/^(?:\d+[.)]\s|blanda |forma |stek |koka |skär |sätt |värm |hacka |rör |servera |häll |lägg )/i.test(
            line
          )
        ) {
          result.items.push(
            ingredient(line) || { name: line, q: '', unit: 'st' }
          )
          continue
        }
        cooking = true
      }
      result.steps += (result.steps ? '\n' : '') + line
    }
    return result
  }
  function perServing(recipe) {
    return recipe.items.map(({ name, q, unit }) => ({
      name,
      q: (q * units[unit][1]) / recipe.servings,
      unit: units[unit][0],
    }))
  }
  return { parse, perServing, units: Object.keys(units) }
})()
