import { describe, it, expect } from 'vitest';
import { cn, formatDate, formatNumber, capitalize } from '@/shared/lib/utils';

describe('Utility Functions', () => {
  describe('cn', () => {
    it('merges class names and discards falsy values', () => {
      expect(cn('btn', false && 'hidden', undefined, 'btn-primary', null)).toBe('btn btn-primary');
    });
  });

  describe('formatDate', () => {
    it('formats a date instance correctly', () => {
      const formatted = formatDate(new Date('2026-11-29T12:00:00Z'));
      expect(formatted).toContain('2026');
    });

    it('formats an ISO date string correctly', () => {
      const formatted = formatDate('2026-01-15T00:00:00Z');
      expect(formatted).toContain('2026');
    });
  });

  describe('formatNumber', () => {
    it('formats numbers with digit separation', () => {
      expect(formatNumber(1234.56, 1)).toBe('1,234.6');
      expect(formatNumber(1000)).toBe('1,000');
    });
  });

  describe('capitalize', () => {
    it('capitalizes the first letter of string', () => {
      expect(capitalize('breathe')).toBe('Breathe');
      expect(capitalize('')).toBe('');
    });
  });
});
