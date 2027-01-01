document.addEventListener("DOMContentLoaded", function () {
  // [category, name, description, GitHub repository]
  const projects = [
    ["web", "Tender Connect", "A platform that streamlines tender discovery and management.", "tender_connect"],
    ["web", "MeetingROI", "Live meeting cost tracker that also logs decisions and actions and scores each meeting.", "MeetingROI"],
    ["web", "GeminiMindVault", "Private AI-powered journal built with Gemini, Firebase and Google Cloud.", "GeminiMindVault"],
    ["web", "RAG Chatbot", "Chat with PDF documents using vector embeddings, ChromaDB and an LLM.", "retrieval-augmented-chatbot"],
    ["web", "GitHub Access Report", "A Node.js API that reports GitHub repository access.", "github-access-report"],
    ["mobile", "YouTube Clone", "A YouTube clone for Android, built with Kotlin.", "YouTube-Clone"],
    ["mobile", "Character Browser (iOS)", "SwiftUI app that lists characters from a public API, with search and detail views.", "character-browser-ios"],
    ["mobile", "Dice Roller", "A simple dice rolling app written in Kotlin.", "dice-roller_kT"],
    ["desktop", "RigLab", "Learn PC hardware by assembling a computer, with live compatibility checks and a quiz.", "RigLab"],
    ["desktop", "ArchStudio", "2D drafting studio for floor plans and room layouts, with PNG and SVG export.", "ArchStudio"],
    ["desktop", "PyPhoto Editor", "Photo editor with adjustments, live filters and drawing tools, built with Tkinter and Pillow.", "pyphoto-editor"],
    ["cyber", "CyberScope", "SOC-style toolkit with Nmap scans, CVE lookup, risk scoring and PDF reports.", "CyberScope"],
    ["cyber", "SecForge", "Python desktop toolkit for authorized security testing and network analysis.", "SecForge"],
    ["cyber", "SecureScripts", "Security and automation scripts in Python, Bash and PowerShell.", "SecureScripts"],
    ["network", "C Honeypot", "A honeypot written in C that tracks unauthorized access attempts.", "C-Honeypot"],
    ["network", "TCP Chat Application", "Real-time chat between multiple users over TCP, written in C.", "TCP-Chat-Application"],
    ["network", "Chat Client and Server", "A client-server chat program written in Java.", "ChatClient_Server"],
    ["crypto", "SecureFileVault", "Password-based file encryption and decryption using AES-256-GCM.", "SecureFileVault"],
    ["crypto", "XOR File Encryption", "A simple XOR-based file encryption tool in C++.", "XOR-File-Encryption"],
    ["academic", "Sentinel Cyber Portal", "AI-powered cyber incident reporting system.", "sentinel-cyber-portal"],
    ["academic", "Quiz Application", "A quiz app project.", "Quiz-Application.-Py"],
    ["academic", "Scientific Calculator", "A web-based scientific calculator.", "Scientific-Calculator"],
    ["academic", "To-Do List", "A simple task list app.", "To-Do-List"]
  ];

  projects.forEach(([category, name, description, repo]) => {
    const container = document.getElementById(category + "-projects");
    if (!container) {
      console.warn("Unknown category:", category);
      return;
    }

    const card = document.createElement("article");
    card.className = "project-card";
    card.innerHTML = `
      <h3>${name}</h3>
      <p>${description}</p>
      <a href="https://github.com/CosmicViraj/${repo}" target="_blank" rel="noopener">View on GitHub</a>`;
    container.appendChild(card);
  });
});