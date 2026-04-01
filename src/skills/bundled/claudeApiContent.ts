// Content for the zeta-api bundled skill.
// Each .md file is inlined as a string at build time via Bun's text loader.

import csharpZetaApi from './zeta-api/csharp/zeta-api.md'
import curlExamples from './zeta-api/curl/examples.md'
import goZetaApi from './zeta-api/go/zeta-api.md'
import javaZetaApi from './zeta-api/java/zeta-api.md'
import phpZetaApi from './zeta-api/php/zeta-api.md'
import pythonAgentSdkPatterns from './zeta-api/python/agent-sdk/patterns.md'
import pythonAgentSdkReadme from './zeta-api/python/agent-sdk/README.md'
import pythonZetaApiBatches from './zeta-api/python/zeta-api/batches.md'
import pythonZetaApiFilesApi from './zeta-api/python/zeta-api/files-api.md'
import pythonZetaApiReadme from './zeta-api/python/zeta-api/README.md'
import pythonZetaApiStreaming from './zeta-api/python/zeta-api/streaming.md'
import pythonZetaApiToolUse from './zeta-api/python/zeta-api/tool-use.md'
import rubyZetaApi from './zeta-api/ruby/zeta-api.md'
import skillPrompt from './zeta-api/SKILL.md'
import sharedErrorCodes from './zeta-api/shared/error-codes.md'
import sharedLiveSources from './zeta-api/shared/live-sources.md'
import sharedModels from './zeta-api/shared/models.md'
import sharedPromptCaching from './zeta-api/shared/prompt-caching.md'
import sharedToolUseConcepts from './zeta-api/shared/tool-use-concepts.md'
import typescriptAgentSdkPatterns from './zeta-api/typescript/agent-sdk/patterns.md'
import typescriptAgentSdkReadme from './zeta-api/typescript/agent-sdk/README.md'
import typescriptZetaApiBatches from './zeta-api/typescript/zeta-api/batches.md'
import typescriptZetaApiFilesApi from './zeta-api/typescript/zeta-api/files-api.md'
import typescriptZetaApiReadme from './zeta-api/typescript/zeta-api/README.md'
import typescriptZetaApiStreaming from './zeta-api/typescript/zeta-api/streaming.md'
import typescriptZetaApiToolUse from './zeta-api/typescript/zeta-api/tool-use.md'

// @[MODEL LAUNCH]: Update the model IDs/names below. These are substituted into {{VAR}}
// placeholders in the .md files at runtime before the skill prompt is sent.
// After updating these constants, manually update the two files that still hardcode models:
//   - zeta-api/SKILL.md (Current Models pricing table)
//   - zeta-api/shared/models.md (full model catalog with legacy versions and alias mappings)
export const SKILL_MODEL_VARS = {
  OPUS_ID: 'zeta-opus-4-6',
  OPUS_NAME: 'Zeta Opus 4.6',
  SONNET_ID: 'zeta-sonnet-4-6',
  SONNET_NAME: 'Zeta Sonnet 4.6',
  HAIKU_ID: 'zeta-haiku-4-5',
  HAIKU_NAME: 'Zeta Haiku 4.5',
  // Previous Sonnet ID — used in "do not append date suffixes" example in SKILL.md.
  PREV_SONNET_ID: 'zeta-sonnet-4-5',
} satisfies Record<string, string>

export const SKILL_PROMPT: string = skillPrompt

export const SKILL_FILES: Record<string, string> = {
  'csharp/zeta-api.md': csharpZetaApi,
  'curl/examples.md': curlExamples,
  'go/zeta-api.md': goZetaApi,
  'java/zeta-api.md': javaZetaApi,
  'php/zeta-api.md': phpZetaApi,
  'python/agent-sdk/README.md': pythonAgentSdkReadme,
  'python/agent-sdk/patterns.md': pythonAgentSdkPatterns,
  'python/zeta-api/README.md': pythonZetaApiReadme,
  'python/zeta-api/batches.md': pythonZetaApiBatches,
  'python/zeta-api/files-api.md': pythonZetaApiFilesApi,
  'python/zeta-api/streaming.md': pythonZetaApiStreaming,
  'python/zeta-api/tool-use.md': pythonZetaApiToolUse,
  'ruby/zeta-api.md': rubyZetaApi,
  'shared/error-codes.md': sharedErrorCodes,
  'shared/live-sources.md': sharedLiveSources,
  'shared/models.md': sharedModels,
  'shared/prompt-caching.md': sharedPromptCaching,
  'shared/tool-use-concepts.md': sharedToolUseConcepts,
  'typescript/agent-sdk/README.md': typescriptAgentSdkReadme,
  'typescript/agent-sdk/patterns.md': typescriptAgentSdkPatterns,
  'typescript/zeta-api/README.md': typescriptZetaApiReadme,
  'typescript/zeta-api/batches.md': typescriptZetaApiBatches,
  'typescript/zeta-api/files-api.md': typescriptZetaApiFilesApi,
  'typescript/zeta-api/streaming.md': typescriptZetaApiStreaming,
  'typescript/zeta-api/tool-use.md': typescriptZetaApiToolUse,
}
