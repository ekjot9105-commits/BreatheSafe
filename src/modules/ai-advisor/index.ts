/**
 * @fileoverview Public entry point for the AI Advisor module.
 */

export * from './domain/entities';
export * from './domain/prompt-templates';
export * from './domain/validators';
export * from './domain/curated-fallbacks';
export * from './application/generate-routines';
export * from './application/generate-indoor-tips';
export * from './application/generate-alternatives';
export * from './application/calculate-impact';
export * from './presentation/hooks/use-ai-advisor';
export * from './presentation/components/ai-recommendation-panel';
export * from './presentation/components/routine-card';
export * from './presentation/components/indoor-tip-card';
export * from './presentation/components/alternative-card';
