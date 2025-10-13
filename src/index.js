const core = require('@actions/core');
const github = require('@actions/github');
const parseConfig = require('./parseConfig.js');
const validatePrTitle = require('./validatePrTitle.js');

async function run() {
    try {
        const config = parseConfig();
        const client = github.getOctokit(process.env.GITHUB_TOKEN);

        const pr = github.context.payload.pull_request;
        if (!pr) throw new Error('No pull request context found');

        const { data: pullRequest } = await client.rest.pulls.get({
            owner: pr.base.repo.owner.login,
            repo: pr.base.repo.name,
            pull_number: pr.number
        });

        validatePrTitle(pullRequest.title, config);

        core.info(`✅ PR title "${pullRequest.title}" is valid`);

    } catch (error) {
        core.setOutput("error_message", error.message);
        core.setFailed(error.message);
    }
}

(async () => {
    await run();
})();