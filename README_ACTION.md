# Local and hosted automation

Run node check-action.mjs on Linux or macOS. This tests the local runner contract only. Use Node 22+ and bash.

After a trusted checkout of the independent ProofX repository, this smoke test is valid in a GitHub job with contents: read and no secrets.

    - uses: ./
      with:
        file: example.json
        gate: 'true'

For a consumer repository, use the trusted ProofX action at its verified full commit SHA, with the correct directory prefix when vendored. Do not use a PR-controlled local action to enforce a mandatory check. Inputs are aggregates visible in the step summary. Do not supply sensitive data to public workflows. No model calls or uploads are needed. Do not trust acceptance labels supplied by an untrusted PR.

Cloudflare dashboard build configuration: run node build.mjs in this folder, then npx --yes wrangler@4.173.1 deploy --config wrangler.toml in the same folder. Restrict the production branch, disable publishing untrusted previews, and use an account-scoped deploy token. First run node --test test.mjs and node check-action.mjs. Test the resulting /health and /example.json endpoints. There is no actual CI installation in this package.
