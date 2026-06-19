export function isPremium(membershipTier: string): boolean {
  return membershipTier === 'premium';
}

export function canAccess(tier: 'free' | 'premium', userTier: string): boolean {
  if (tier === 'free') return true;
  return isPremium(userTier);
}
