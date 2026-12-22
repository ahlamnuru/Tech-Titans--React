import { useEffect } from "react";
import { useState } from "react";

export default function SaveButton() {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }
    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  function handleSaveCLick() {
    console.log('Progress saved');
    
  }
  return (
    <button disabled={!isOnline} onClick={handleSaveCLick}>
      {isOnline ? 'save Progress' : 'Reconnecting'}
    </button>
  )
}




