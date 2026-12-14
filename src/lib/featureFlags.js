// Treat unset or misspelled values as disabled. Read on the server; layouts
// pass only the booleans their client navigation needs.
export const archiveEnabled = process.env.ENABLE_COMMUNITY_ARCHIVE === "true";
export const resultsCardsEnabled = process.env.ENABLE_RESULTS_CARDS === "true";
