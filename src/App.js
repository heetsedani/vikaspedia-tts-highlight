import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Button,
  Select,
  MenuItem,
  Box,
  Paper,
} from "@mui/material";

function App() {
  const text =
  "Online scams and frauds have increased rapidly in recent years. Many people receive fake messages, calls, or emails that try to steal personal information such as bank details or passwords. Scammers often create a sense of urgency by claiming that an account is blocked or a reward is waiting. It is important to verify information, avoid clicking unknown links, and never share sensitive details with untrusted sources.";

  const words = text.split(" ");

  const [language, setLanguage] = useState("en-IN");
  const [voices, setVoices] = useState([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(-1);

  // Load available voices
  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  // PLAY
  const handlePlay = () => {
    const synth = window.speechSynthesis;
    synth.cancel();
    setCurrentWordIndex(-1);

    const utter = new SpeechSynthesisUtterance(text);

    const selectedVoice = voices.find((v) => v.lang === language);
    if (selectedVoice) {
      utter.voice = selectedVoice;
    }

    utter.rate = 1;

    // Highlight words using onboundary
    utter.onboundary = (event) => {
      if (event.name === "word") {
        const index =
          text.substring(0, event.charIndex).split(" ").length - 1;
        setCurrentWordIndex(index);
      }
    };

    utter.onend = () => {
      setCurrentWordIndex(-1);
    };

    synth.speak(utter);
  };

  // PAUSE
  const handlePause = () => {
    window.speechSynthesis.pause();
  };

  // RESUME
  const handleResume = () => {
    window.speechSynthesis.resume();
  };

  // STOP
  const handleStop = () => {
    window.speechSynthesis.cancel();
    setCurrentWordIndex(-1);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Vikaspedia TTS with Text Highlighting
        </Typography>

        {/* Text with Highlighting */}
        <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
          {words.map((word, index) => (
  <span
    key={index}
    style={{
      backgroundColor:
        index === currentWordIndex ? "#ffeb3b" : "transparent",
      padding: "2px 4px",
      borderRadius: "4px",
    }}
  >
    {word + " "}
  </span>
))}
        </Typography>
        {/* Language Selector */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1">Select Language</Typography>
          <Select
            fullWidth
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <MenuItem value="en-IN">English (India)</MenuItem>
            <MenuItem value="hi-IN">Hindi</MenuItem>
            <MenuItem value="mr-IN">Marathi</MenuItem>
            <MenuItem value="gu-IN">Gujarati</MenuItem>
            <MenuItem value="ta-IN">Tamil</MenuItem>
            <MenuItem value="te-IN">Telugu</MenuItem>
          </Select>
        </Box>

        {/* Controls */}
        <Box>
          <Button variant="contained" sx={{ mr: 1 }} onClick={handlePlay}>
            Play
          </Button>
          <Button variant="outlined" sx={{ mr: 1 }} onClick={handlePause}>
            Pause
          </Button>
          <Button variant="outlined" sx={{ mr: 1 }} onClick={handleResume}>
            Resume
          </Button>
          <Button variant="contained" color="error" onClick={handleStop}>
            Stop
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default App;
