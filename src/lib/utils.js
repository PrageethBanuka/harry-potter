// Utility helper functions for shadcn-style components
// Provides a cn() function for conditional class merging.

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
