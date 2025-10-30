# 100 Days of Offensive Security Challenge

A comprehensive web application to track your journey through 100 days of offensive security learning and practice. This challenge covers essential topics in penetration testing, ethical hacking, and security research.

## Features

- **100 Curated Challenges**: Carefully designed daily challenges covering all major offensive security domains
- **Progress Tracking**: Mark challenges as complete and track your progress with local storage persistence
- **Streak Counter**: Stay motivated with a daily streak tracker
- **Category Filtering**: Filter challenges by category (Web, Binary, Crypto, Network, Reverse Engineering, Other)
- **Progress Export**: Export your progress data as JSON
- **Dark Theme**: Terminal-inspired hacker aesthetic with green-on-black theme
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no frameworks or build tools required

## Challenge Categories

### Web Exploitation (20+ challenges)
- XSS (Reflected, Stored, DOM-based)
- SQL Injection (Basic, Blind, Time-based)
- CSRF, XXE, SSRF
- JWT & OAuth vulnerabilities
- Template Injection & Deserialization
- API & GraphQL security

### Binary Exploitation (15+ challenges)
- Buffer Overflows (Stack & Heap)
- ROP Chains & Format Strings
- Shellcode Development
- DEP/ASLR/Canary Bypass
- Use-After-Free vulnerabilities

### Cryptography (10+ challenges)
- Hash Functions & Password Cracking
- Classic Ciphers (Caesar, XOR)
- RSA & Public Key Cryptography
- Padding Oracle Attacks
- SSL/TLS Analysis

### Network Security (12+ challenges)
- Port Scanning & Enumeration
- ARP Spoofing & MITM
- Wireless Security (WiFi, WPA2, WPS)
- Protocol Analysis with Wireshark
- Network Pivoting

### Reverse Engineering (10+ challenges)
- Static & Dynamic Analysis
- Disassembly with IDA/Ghidra/radare2
- Crackme Challenges
- Anti-Debugging Techniques
- Malware Analysis Basics

### Other Topics (30+ challenges)
- Linux Privilege Escalation
- Windows Security
- Mobile Security (Android & iOS)
- Forensics & Steganography
- Cloud Security
- Social Engineering

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (optional, for viewing source code)

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/proj001.git
cd proj001
```

2. Open `index.html` in your web browser:
```bash
# On Linux/Mac
open index.html

# On Windows
start index.html

# Or use a local server (recommended)
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### Usage

1. **Start the Challenge**: Open the application and you'll see all 100 days of challenges
2. **Complete Daily Tasks**: Read each challenge description and complete the task
3. **Mark as Complete**: Check the box next to each challenge once you've completed it
4. **Filter by Category**: Use the filter buttons to focus on specific security domains
5. **Track Progress**: Watch your completion percentage and streak counter grow
6. **Export Progress**: Click "Export Progress" to download your achievement data

## Project Structure

```
proj001/
├── index.html          # Main HTML structure
├── styles.css          # Styling and dark theme
├── challenges.js       # 100 challenge definitions
├── app.js             # Application logic and state management
└── README.md          # This file
```

## Learning Resources

To complete these challenges, you may need:

### Essential Tools
- **Kali Linux** or **Parrot OS** - Penetration testing distributions
- **Burp Suite** - Web application security testing
- **Wireshark** - Network protocol analyzer
- **Ghidra** / **IDA Free** - Reverse engineering tools
- **GDB** - GNU Debugger
- **Python** - For scripting and automation

### Learning Platforms
- [HackTheBox](https://www.hackthebox.eu/) - Penetration testing labs
- [TryHackMe](https://tryhackme.com/) - Guided cybersecurity training
- [PicoCTF](https://picoctf.org/) - Beginner-friendly CTF
- [OverTheWire](https://overthewire.org/) - Wargames for learning security

### Books & Resources
- "The Web Application Hacker's Handbook" by Dafydd Stuttard
- "Hacking: The Art of Exploitation" by Jon Erickson
- "Practical Malware Analysis" by Michael Sikorski
- OWASP Testing Guide
- GTFOBins for privilege escalation

## Tips for Success

1. **Consistency is Key**: Try to complete at least one challenge per day
2. **Take Notes**: Document your findings and techniques
3. **Build a Lab**: Set up VMs for safe, legal practice
4. **Join Communities**: Connect with other security enthusiasts on Discord, Reddit, Twitter
5. **Stay Legal**: Only test systems you have permission to attack
6. **Document Everything**: Keep a blog or notes of your learnings
7. **Ask Questions**: The security community is generally helpful - don't hesitate to ask

## Ethical Considerations

**IMPORTANT**: This challenge is designed for educational purposes only.

- Only practice on authorized systems (your own VMs, authorized CTF platforms, bug bounty programs)
- Never attack systems without explicit written permission
- Understand and comply with laws like the Computer Fraud and Abuse Act (CFAA)
- Use your skills for defensive security and making the internet safer
- Respect privacy and data protection regulations

## Contributing

Contributions are welcome! If you have ideas for new challenges or improvements:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-challenge`)
3. Commit your changes (`git commit -am 'Add new challenge'`)
4. Push to the branch (`git push origin feature/new-challenge`)
5. Open a Pull Request

## Keyboard Shortcuts

- `Ctrl/Cmd + E` - Export progress

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Inspired by the #100DaysOfCode challenge
- Challenge ideas drawn from real-world penetration testing scenarios
- Community feedback from CTF players and security researchers

## Support

If you find this project helpful:
- Star the repository
- Share it with others learning offensive security
- Contribute new challenges or improvements
- Report bugs or suggest features via Issues

---

**Happy Hacking!** Remember: With great power comes great responsibility. Use your knowledge ethically and legally.

```
root@offsec:~# whoami
ethical_hacker
```
