import { useRef, useState } from "react";

export default function useSpeechRecognition(setPrompt) {
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);

  const startListening = () => {
    // Chrome / Edge support
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    // Browser doesn't support speech recognition
    if (!SpeechRecognition) {
      alert(
        "Voice input is not supported in this browser."
      );
      return;
    }

    // Create speech recognition instance
    const recognition =
      new SpeechRecognition();

    recognitionRef.current = recognition;

    // Language
    recognition.lang = "en-US";

    // Stop automatically after user finishes speaking
    recognition.continuous = false;

    // We only want final results
    recognition.interimResults = false;


    // ==============================
    // START LISTENING
    // ==============================

    recognition.onstart = () => {
      setIsListening(true);
    };


    // ==============================
    // SPEECH RESULT
    // ==============================

    recognition.onresult = (event) => {
      const transcript =
        event.results[0][0].transcript;

      console.log(
        "Voice transcript:",
        transcript
      );

      // Put recognized speech
      // inside existing chat input
      setPrompt(transcript);
    };


    // ==============================
    // STOP LISTENING
    // ==============================

    recognition.onend = () => {
      setIsListening(false);
    };


    // ==============================
    // ERROR
    // ==============================

    recognition.onerror = (event) => {
      console.error(
        "Speech recognition error:",
        event.error
      );

      setIsListening(false);
    };


    // Start microphone
    recognition.start();
  };


  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    setIsListening(false);
  };


  return {
    isListening,
    startListening,
    stopListening,
  };
}