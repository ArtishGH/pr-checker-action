function validatePrTitle(title, { types, scopes, requireScope, headerPattern }) {
    const match = title.match(headerPattern);
    if (!match || !match.groups) {
        throw new Error(`PR title "${title}" does not match [Type][Lane] <subject> format`);
    }

    const { type, scope } = match.groups;

    if (!types.includes(type)) {
        throw new Error(`Type "${type}" is not allowed. Allowed types: ${types.join(', ')}`);
    }

    if (requireScope && (!scope || !scopes.includes(scope))) {
        throw new Error(`Scope "${scope}" is not allowed. Allowed scopes: ${scopes.join(', ')}`);
    }
}

module.exports = validatePrTitle;