import { useEffect, useState } from "react";

export default function useTextToSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const speak = (text) => {
    if (!text) return;

    if (!("speechSynthesis" in window)) {
      alert(
        "Text-to-speech is not supported in this browser."
      );
      return;
    }

    // Stop anything currently speaking
    window.speechSynthesis.cancel();

    const speech =
      new SpeechSynthesisUtterance(text);

    // Voice settings
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onstart = () => {
      setIsSpeaking(true);
    };

    speech.onend = () => {
      setIsSpeaking(false);
    };

    speech.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(speech);
  };


  const stopSpeaking = () => {
    window.speechSynthesis.cancel();

    setIsSpeaking(false);
  };


  // Stop speaking if component unmounts
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);


  return {
    isSpeaking,
    speak,
    stopSpeaking,
  };
}