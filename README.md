# OSINT Recon Automator

An automated Open Source Intelligence (OSINT) gathering tool designed for the reconnaissance phase of penetration testing engagements. This web-based application consolidates multiple OSINT techniques into a single, easy-to-use dashboard.

## Features

- **Automated Reconnaissance**: Run multiple OSINT modules simultaneously with one click
- **Multiple Target Types**: Support for domains, email addresses, usernames, and IP addresses
- **8 Intelligence Modules**: Domain info, DNS records, subdomain discovery, email intelligence, technology detection, social media, breach data, and public exposure
- **Real-time Progress Tracking**: Watch modules execute in real-time with status indicators
- **Multiple Export Formats**: Export findings as JSON or professionally formatted HTML reports
- **Dark Theme**: Terminal-inspired interface with a hacker aesthetic
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **No Dependencies**: Pure HTML, CSS, and JavaScript - no external libraries or build tools required
- **Client-Side Only**: All processing happens in the browser - no server required

## OSINT Modules

### 1. Domain Intelligence
- WHOIS information lookup
- Domain registration details
- Registrar information
- Creation and expiration dates
- Domain status flags

### 2. DNS Enumeration
- A, AAAA, MX, NS, TXT, CNAME records
- Mail server identification
- Nameserver discovery
- SPF/DMARC record analysis
- DNS zone information

### 3. Subdomain Discovery
- Common subdomain enumeration
- Brute-force subdomain detection
- IP address resolution
- Active subdomain identification
- Certificate transparency logs

### 4. Email Intelligence
- Email format validation
- Domain verification
- MX record checking
- Disposable email detection
- Email pattern discovery

### 5. Technology Detection
- Web server identification
- Programming language detection
- Framework identification
- CMS detection
- JavaScript library identification
- CDN and analytics detection

### 6. Social Media Presence
- Twitter/X profile discovery
- LinkedIn company pages
- Facebook pages
- Instagram accounts
- GitHub repositories
- YouTube channels

### 7. Breach Intelligence
- Data breach lookup
- Compromised credential identification
- Breach timeline analysis
- Risk assessment
- Security recommendations

### 8. Public Exposure
- GitHub code search
- Pastebin monitoring
- Shodan port scanning
- Certificate transparency
- robots.txt analysis
- Publicly exposed files

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for external API lookups in real implementations)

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

1. **Enter Target**: Type a domain (example.com), email (user@example.com), username (@username), or IP address
2. **Select Type**: Choose the appropriate target type from the dropdown
3. **Start Scan**: Click "Start Reconnaissance" to begin automated OSINT gathering
4. **Monitor Progress**: Watch as each module executes and displays results in real-time
5. **Review Findings**: Examine the collected intelligence in each module card
6. **Export Results**: Save your findings as JSON or HTML report
7. **Clear Results**: Reset all data to scan a new target

## How It Works

This tool simulates OSINT reconnaissance techniques commonly used in penetration testing:

1. **Target Input**: User specifies target and type
2. **Module Selection**: System automatically selects relevant modules based on target type
3. **Parallel Execution**: Modules run sequentially with simulated API calls
4. **Data Aggregation**: Results are collected and displayed in organized cards
5. **Export Capability**: Findings can be exported for reporting or further analysis

### Simulated vs. Real Data

**Current Implementation**: This demo version generates simulated data for educational purposes. It demonstrates the UI/UX and workflow of an OSINT tool without making real API calls.

**Real Implementation**: To make this production-ready, you would integrate:
- WHOIS APIs (WHOIS XML API, WhoisFreaks)
- DNS lookup services (Google DNS API, Cloudflare)
- Subdomain enumeration (SecurityTrails, VirusTotal)
- Breach databases (Have I Been Pwned API)
- Social media APIs (Twitter, LinkedIn, GitHub)
- Technology detection (Wappalyzer, BuiltWith)
- Search engines (Google Custom Search, Shodan)

## Project Structure

```
proj001/
├── index.html          # Main application interface
├── styles.css          # Dark theme styling and responsive design
├── osint-modules.js    # OSINT reconnaissance modules
├── app.js             # Application logic and orchestration
└── README.md          # This documentation
```

## Technical Details

### Architecture
- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **State Management**: Simple JavaScript object for app state
- **Async Operations**: Promises and async/await for module execution
- **Data Storage**: In-memory storage during session
- **Export**: Blob API for file downloads

### Module System
Each OSINT module follows a consistent pattern:
```javascript
async function moduleName(target) {
    // Perform reconnaissance
    // Return array of {label, value} objects
    return results;
}
```

### Extensibility
Adding new modules is straightforward:
1. Create module function in `osint-modules.js`
2. Add module card to `index.html`
3. Register module in `getModulesForTargetType()` in `app.js`

## Customization

### Adding New Modules
```javascript
// In osint-modules.js
async function customModule(target) {
    const results = [];
    // Your OSINT logic here
    results.push({ label: 'Finding', value: 'Data' });
    return results;
}

// In app.js, add to allModules array
{
    id: 'custom',
    name: 'Custom Module',
    func: OSINTModules.customModule,
    types: ['domain']
}
```

### Integrating Real APIs
Replace simulated data with real API calls:
```javascript
async function domainIntelligence(target) {
    const response = await fetch(`https://api.whoisxml.com/v1/whois?apiKey=YOUR_KEY&domainName=${target}`);
    const data = await response.json();
    // Process and return results
}
```

## Use Cases

### Penetration Testing
- Initial reconnaissance phase
- Target profiling
- Attack surface mapping
- Vulnerability identification

### Security Research
- Threat intelligence gathering
- Domain monitoring
- Brand protection
- Competitive analysis

### Red Team Operations
- Target reconnaissance
- Social engineering preparation
- Infrastructure mapping
- Attack planning

### Bug Bounty Hunting
- Program reconnaissance
- Subdomain discovery
- Technology stack identification
- Endpoint discovery

## Ethical Considerations

**CRITICAL**: This tool is for authorized security testing and educational purposes ONLY.

### Legal Requirements
- ✅ Only scan domains/systems you own or have explicit written permission to test
- ✅ Use on authorized bug bounty programs with proper scope
- ✅ Practice on your own infrastructure or dedicated testing environments
- ❌ NEVER scan targets without authorization
- ❌ NEVER use gathered intelligence for malicious purposes
- ❌ NEVER violate privacy laws or data protection regulations

### Responsible Disclosure
- If you discover vulnerabilities, follow responsible disclosure practices
- Contact the affected organization privately before public disclosure
- Allow reasonable time for remediation
- Comply with Computer Fraud and Abuse Act (CFAA) and equivalent laws

### Privacy & Ethics
- Respect individual privacy
- Don't collect or store personal information unnecessarily
- Follow GDPR, CCPA, and other privacy regulations
- Use skills for defensive security and making the internet safer

## Roadmap

### Planned Features
- [ ] Real API integrations (WHOIS, DNS, etc.)
- [ ] Scan history and saved reports
- [ ] Custom module builder UI
- [ ] Scheduled/automated scans
- [ ] Collaboration features
- [ ] Integration with other security tools
- [ ] Machine learning for anomaly detection
- [ ] Dark web monitoring
- [ ] Continuous monitoring mode

### Community Requested
- [ ] CLI version
- [ ] Docker container
- [ ] Browser extension
- [ ] Mobile app
- [ ] Team workspaces

## Contributing

We welcome contributions! Here's how you can help:

### Types of Contributions
- **New Modules**: Add additional OSINT techniques
- **API Integrations**: Connect real data sources
- **UI Improvements**: Enhance user experience
- **Documentation**: Improve guides and examples
- **Bug Fixes**: Report and fix issues
- **Testing**: Help test new features

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-module`)
3. Make your changes with clear commit messages
4. Test thoroughly
5. Submit a pull request with detailed description

### Coding Standards
- Use ES6+ JavaScript features
- Follow existing code style
- Comment complex logic
- Update documentation for new features

## Troubleshooting

### Common Issues

**Module not running**
- Check browser console for errors
- Ensure target format is correct
- Verify internet connection for API calls

**Export not working**
- Check browser allows downloads
- Ensure scan is complete
- Try different export format

**Slow performance**
- Clear browser cache
- Close unnecessary tabs
- Check network connection

## Security

### Reporting Vulnerabilities
If you discover a security vulnerability:
1. Do NOT open a public issue
2. Email security concerns privately
3. Provide detailed reproduction steps
4. Allow time for patching before disclosure

## Browser Compatibility

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Opera 76+
- ⚠️ IE 11 (not supported)

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Inspired by professional OSINT tools like Maltego, Recon-ng, and theHarvester
- Built for the offensive security community
- Special thanks to all contributors and testers
- Designed as a learning project for 100 Days of Code offensive security challenge

## Resources

### OSINT Learning
- [OSINT Framework](https://osintframework.com/) - Comprehensive OSINT tool directory
- [Awesome OSINT](https://github.com/jivoi/awesome-osint) - Curated OSINT resources
- [OSINT Dojo](https://www.osintdojo.com/) - Training and techniques

### Related Tools
- [Maltego](https://www.maltego.com/) - Professional OSINT platform
- [Recon-ng](https://github.com/lanmaster53/recon-ng) - Web reconnaissance framework
- [theHarvester](https://github.com/laramies/theHarvester) - Email and subdomain gathering
- [Shodan](https://www.shodan.io/) - Internet device search engine
- [Censys](https://censys.io/) - Internet-wide scanning platform

## Support

If you find this project helpful:
- ⭐ Star the repository
- 🐦 Share with the infosec community
- 🛠️ Contribute improvements
- 🐛 Report bugs via Issues
- 💬 Join discussions

## Contact

- GitHub Issues: For bug reports and feature requests
- Pull Requests: For code contributions
- Discussions: For questions and community chat

---

**Remember**: With great power comes great responsibility. Use OSINT ethically and legally.

```
root@recon:~# ./osint-automator --target example.com --legal --authorized
[+] Starting authorized reconnaissance...
[+] Always obtain permission before scanning
[+] Use your skills to make the internet safer
```

**Built with ❤️ for the ethical hacking community**
