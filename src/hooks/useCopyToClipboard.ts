import { useState, useCallback } from 'react';

export const useCopyToClipboard = () => {
  const [isCopied, setIsCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const copyToClipboard = useCallback(async (text: string) => {
    if (!text || !text.trim()) {
      setError('No text to copy');
      return false;
    }

    try {
      setError(null); // Clear previous errors
      
      // Modern browsers with Clipboard API
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed'; // Use fixed instead of absolute
        textArea.style.left = '-9999px';
        textArea.style.top = '-9999px';
        textArea.style.opacity = '0';
        textArea.style.pointerEvents = 'none';
        textArea.setAttribute('readonly', '');
        textArea.setAttribute('aria-hidden', 'true');
        
        document.body.appendChild(textArea);
        
        // Select the text
        textArea.focus();
        textArea.select();
        textArea.setSelectionRange(0, text.length);
        
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (!successful) {
          throw new Error('Copy command was not successful');
        }
      }

      setIsCopied(true);
      setError(null);
      
      console.log('✅ Text copied to clipboard successfully');
      
      // Reset the copied state after 3 seconds
      setTimeout(() => {
        setIsCopied(false);
      }, 3000);
      
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to copy to clipboard';
      setError(`Copy failed: ${errorMessage}. Try selecting and copying the text manually.`);
      setIsCopied(false);
      console.error('❌ Copy to clipboard failed:', err);
      return false;
    }
  }, []);

  return {
    copyToClipboard,
    isCopied,
    error
  };
};
