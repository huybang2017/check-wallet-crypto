export function isValidEthereumAddress(address: string): boolean {
  // Basic Ethereum address validation
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

export function validateWalletAddress(address: string): { valid: boolean; error?: string } {
  if (!address || address.trim().length === 0) {
    return {
      valid: false,
      error: 'Wallet address is required',
    };
  }

  const trimmed = address.trim();

  if (!trimmed.startsWith('0x')) {
    return {
      valid: false,
      error: 'Ethereum addresses must start with 0x',
    };
  }

  if (trimmed.length !== 42) {
    return {
      valid: false,
      error: `Invalid address length. Expected 42 characters, got ${trimmed.length}`,
    };
  }

  if (!isValidEthereumAddress(trimmed)) {
    return {
      valid: false,
      error: 'Invalid address format. Must be a valid hexadecimal string',
    };
  }

  return { valid: true };
}

