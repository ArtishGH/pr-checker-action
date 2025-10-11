const core = require('@actions/core');

function parseConfig() {
    const types = core.getInput('types').split(',').map(s => s.trim());
    const scopes = core.getInput('scopes').split(',').map(s => s.trim());
    const requireScope = core.getInput('requireScope') === 'true';
    const headerPattern = new RegExp(core.getInput('headerPattern'));

    return { types, scopes, requireScope, headerPattern };
}

module.exports = parseConfig;