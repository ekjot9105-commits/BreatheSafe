/**
 * @fileoverview Unit tests for the AI output sanitizer.
 */

import { describe, it, expect } from 'vitest';
import { sanitizeAiOutput } from '@/shared/lib/sanitizer';

describe('sanitizeAiOutput', () => {
  it('strips dangerous script tags and executable content', () => {
    const malicious = 'Safe text <script>alert("xss")</script> and more text';
    expect(sanitizeAiOutput(malicious)).toBe('Safe text and more text');
  });

  it('removes inline event handlers', () => {
    const input = '<div onclick="stealTokens()">Click me</div>';
    expect(sanitizeAiOutput(input)).toBe('Click me');
  });

  it('removes standard HTML markup tags while retaining text', () => {
    const html = '<h1>Title</h1><p>Paragraph with <strong>bold</strong> text.</p>';
    expect(sanitizeAiOutput(html)).toBe('Title Paragraph with bold text.');
  });

  it('normalizes excessive whitespace and trims', () => {
    const spaced = '   Multiple    spaces   between   words.   ';
    expect(sanitizeAiOutput(spaced)).toBe('Multiple spaces between words.');
  });
});
