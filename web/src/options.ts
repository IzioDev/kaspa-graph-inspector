function parseEnvBoolean(envVar: string, defaultValue: boolean): boolean {
    const value = process.env[envVar];
    if (value === undefined) {
        return defaultValue;
    }
    return value.toLowerCase() === 'true';
}

export const hideLogo = parseEnvBoolean('REACT_APP_HIDE_LOGO', false);
export const hideDaaScore = parseEnvBoolean('REACT_APP_HIDE_DAA_SCORE', false);
