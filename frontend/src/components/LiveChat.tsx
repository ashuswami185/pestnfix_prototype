import { useEffect } from 'react';

const LiveChat = () => {
  useEffect(() => {
    // Tawk.to integration
    // Replace with your actual Tawk.to property ID
    const TAWK_PROPERTY_ID = 'YOUR_TAWK_PROPERTY_ID';
    const TAWK_WIDGET_ID = 'YOUR_TAWK_WIDGET_ID';
    
    // Skip if already loaded
    if ((window as any).Tawk_API) {
      return;
    }

    // Create Tawk script
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}`;
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    
    // Initialize Tawk_API
    (window as any).Tawk_API = (window as any).Tawk_API || {};
    (window as any).Tawk_LoadStart = new Date();
    
    // Append script
    const firstScript = document.getElementsByTagName('script')[0];
    firstScript.parentNode?.insertBefore(script, firstScript);

    // Cleanup
    return () => {
      // Remove Tawk widget on unmount
      if ((window as any).Tawk_API) {
        try {
          (window as any).Tawk_API.hideWidget();
        } catch (e) {
          console.error('Error hiding Tawk widget:', e);
        }
      }
    };
  }, []);

  return null; // This component doesn't render anything
};

export default LiveChat;

/*
 * SETUP INSTRUCTIONS:
 * 
 * 1. Sign up for Tawk.to (https://www.tawk.to)
 * 2. Create a property/website
 * 3. Get your Property ID and Widget ID from the dashboard
 * 4. Replace TAWK_PROPERTY_ID and TAWK_WIDGET_ID above
 * 5. Add <LiveChat /> to your App.tsx
 * 
 * Customization options:
 * - Customize widget appearance in Tawk.to dashboard
 * - Set business hours
 * - Add chatbots and automated responses
 * - Configure team members
 * 
 * Alternative: Use environment variables
 * - VITE_TAWK_PROPERTY_ID=your_property_id
 * - VITE_TAWK_WIDGET_ID=your_widget_id
 */

