const match = /^v(0|[1-9]\d{0,3})\.(0|[1-9]\d{0,2})\.(0|[1-9]\d{0,2})$/.exec(process.argv[2])
if (!match) throw new Error('Expected vMAJOR.MINOR.PATCH with minor and patch below 1000')
const [, major, minor, patch] = match.map(Number)
const code = 1_000_000 * major + 1_000 * minor + patch
if (code < 2 || code > 2_100_000_000) throw new Error('Version code outside the release range')
console.log(code)
