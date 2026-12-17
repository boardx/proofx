# ProofX
**What does one accepted AI task really cost?**

Compare two versions of an AI workflow on matched tasks, including failed attempts and retries. Runs locally without a model key, sign-up, or billing integration.

### Try it with Node.js 22+
```sh
git clone https://github.com/boardx/proofx.git
cd proofx
node cli.mjs example.json
node local.mjs
```
Open http://127.0.0.1:8724 or download [the single-file offline edition](https://raw.githubusercontent.com/boardx/proofx/main/ProofX_Offline.html) from the source tree as ProofX_Offline.html. No installation needed.

| Synthetic example | Baseline | Candidate |
|---|---:|---:|
| Calls | 3 | 2 |
| Accepted tasks | 2 | 2 |
| Total cost | $0.24 | $0.16 |
| Cost per accepted task | $0.12 | $0.08 |

The sample costs 33.33% less per accepted task. This is a fixture, not a customer result. Failed spend is included once in the total. It is not automatically recoverable.

### Bring your own data
Copy [example.json](example.json) outside the repository. Use one fixed evaluation rule and identical task IDs across base and next. Each call needs a unique id, a task key, group, integer costMicros (1 USD = 1,000,000), and boolean pass. Use anonymous IDs and no prompts or credentials. Maximum 4 MiB and 20,000 calls. ProofX trusts the supplied labels. It does not independently verify quality or connect to a provider.

A task passes if at least one attempt passed. Any previously accepted task that now fails suppresses the savings comparison, as do mismatched task sets or zero accepted tasks. Run node cli.mjs example.json --gate for exit code 2 on regressions or inconclusive comparisons, 1 for invalid input, 0 otherwise.

### Development
Run node --test test.mjs and node check-action.mjs. See [automation](README_ACTION.md) for the composite Action and Worker build. Run node offline.mjs to regenerate the standalone HTML. Apache-2.0.

### 中文
使用同一批任务核算两个版本的合格单价。浏览器只在本地读取脱敏 JSON。请勿将真实账单提交到公开仓库、工作流或 Issue。当前为成本对照预览，不提供自动扣款或模型切换。
