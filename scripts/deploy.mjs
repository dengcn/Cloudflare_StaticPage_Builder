/**
 * Build the selected client and upload it to its own Cloudflare Pages project.
 *
 *   npm run deploy                 # selected client (see npm run use-client)
 *   npm run deploy acme-dental     # select + deploy in one step
 *   npm run deploy:preview         # same, to the "preview" branch
 *
 * The project name comes from clients/<slug>/client.json → pagesProject
 * (default: the slug; demos deploy to demo-<preset>). Create the project once:
 *   npx wrangler pages project create <name> --production-branch main
 */
import { execFileSync } from 'node:child_process';
import { DEFAULT_TARGET, ROOT, readSelection, resolveTarget } from './lib/clients.mjs';

const args = process.argv.slice(2);
const preview = args.includes('--preview');
const requested = args.find((arg) => !arg.startsWith('--')) || process.env.CLIENT || readSelection() || DEFAULT_TARGET;

const target = resolveTarget(requested);
const project = target.meta.pagesProject;
const branch = preview ? 'preview' : 'main';

const run = (cmd, cmdArgs, env = {}) =>
  execFileSync(cmd, cmdArgs, { cwd: ROOT, stdio: 'inherit', env: { ...process.env, ...env } });

console.log(`▶ Deploying ${target.name} → Cloudflare Pages project "${project}" (branch ${branch})`);

// CLIENT pins the prebuild selection to this target.
const buildEnv = { CLIENT: target.name };
if (target.meta.domain && !process.env.SITE_URL) buildEnv.SITE_URL = `https://${target.meta.domain}`;

run('npm', ['run', 'build'], buildEnv);
run('npx', ['wrangler', 'pages', 'deploy', './dist', '--project-name', project, '--branch', branch]);
