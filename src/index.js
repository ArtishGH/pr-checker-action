import core from '@actions/core';
import github from '@actions/github';
import parseConfig from './parseConfig.js';
import validatePrTitle from './validatePrTitle.js';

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
        core.setFailed(error.message);
    }
}

await run();