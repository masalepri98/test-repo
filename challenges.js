const challenges = [
    // Week 1: Web Security Basics
    { day: 1, category: 'web', title: 'XSS Fundamentals', description: 'Learn about Cross-Site Scripting. Write a simple reflected XSS payload that displays an alert box.' },
    { day: 2, category: 'web', title: 'SQL Injection Basics', description: 'Study SQL injection techniques. Practice basic UNION-based SQLi attacks on a vulnerable test application.' },
    { day: 3, category: 'web', title: 'CSRF Attack', description: 'Understand Cross-Site Request Forgery. Create a proof-of-concept CSRF attack.' },
    { day: 4, category: 'web', title: 'Command Injection', description: 'Learn OS command injection. Exploit a vulnerable PHP application that uses system() without sanitization.' },
    { day: 5, category: 'web', title: 'Directory Traversal', description: 'Practice path traversal attacks. Access sensitive files outside the web root directory.' },
    { day: 6, category: 'web', title: 'File Upload Bypass', description: 'Study file upload vulnerabilities. Bypass client-side and server-side file type restrictions.' },
    { day: 7, category: 'web', title: 'XXE Attack', description: 'Explore XML External Entity attacks. Extract data from a server using XXE injection.' },

    // Week 2: Network Security
    { day: 8, category: 'network', title: 'Wireshark Basics', description: 'Install Wireshark and analyze network traffic. Capture and examine HTTP packets.' },
    { day: 9, category: 'network', title: 'ARP Spoofing', description: 'Learn ARP spoofing with arpspoof or ettercap. Understand man-in-the-middle attacks.' },
    { day: 10, category: 'network', title: 'DNS Enumeration', description: 'Use dig, nslookup, and dnsenum for DNS reconnaissance. Map out a domain\'s DNS records.' },
    { day: 11, category: 'network', title: 'Port Scanning', description: 'Master nmap scanning techniques. Learn different scan types: SYN, ACK, UDP, and service detection.' },
    { day: 12, category: 'network', title: 'TCP Handshake Analysis', description: 'Study the TCP 3-way handshake. Analyze SYN, SYN-ACK, ACK packets in Wireshark.' },
    { day: 13, category: 'network', title: 'SSL/TLS Inspection', description: 'Analyze SSL/TLS traffic. Use sslyze or testssl.sh to check for vulnerabilities.' },
    { day: 14, category: 'network', title: 'Network Pivoting', description: 'Learn network pivoting techniques. Set up SSH tunneling and port forwarding.' },

    // Week 3: Binary Exploitation Basics
    { day: 15, category: 'binary', title: 'Buffer Overflow Intro', description: 'Study stack-based buffer overflows. Overflow a local buffer to crash a simple C program.' },
    { day: 16, category: 'binary', title: 'Assembly Language', description: 'Learn x86 or x64 assembly basics. Write a simple "Hello World" in assembly.' },
    { day: 17, category: 'binary', title: 'GDB Debugging', description: 'Master GDB debugger. Set breakpoints, examine registers, and step through code.' },
    { day: 18, category: 'binary', title: 'Stack Layout', description: 'Understand stack memory layout. Visualize EBP, ESP, return addresses, and local variables.' },
    { day: 19, category: 'binary', title: 'Control EIP', description: 'Exploit a buffer overflow to control the instruction pointer (EIP/RIP).' },
    { day: 20, category: 'binary', title: 'Shellcode Basics', description: 'Write basic shellcode. Create a simple /bin/sh shellcode for Linux.' },
    { day: 21, category: 'binary', title: 'NOP Sled', description: 'Learn about NOP sleds. Use them to improve exploit reliability.' },

    // Week 4: Cryptography
    { day: 22, category: 'crypto', title: 'Hash Functions', description: 'Study MD5, SHA-1, SHA-256. Create and compare hashes, understand collision attacks.' },
    { day: 23, category: 'crypto', title: 'Password Cracking', description: 'Use John the Ripper or hashcat to crack password hashes.' },
    { day: 24, category: 'crypto', title: 'Caesar Cipher', description: 'Implement and break a Caesar cipher. Write a brute-force decoder.' },
    { day: 25, category: 'crypto', title: 'Base64 Encoding', description: 'Understand Base64 encoding. Encode and decode data, recognize Base64 patterns.' },
    { day: 26, category: 'crypto', title: 'XOR Cipher', description: 'Study XOR encryption. Break a simple XOR cipher with known plaintext.' },
    { day: 27, category: 'crypto', title: 'RSA Basics', description: 'Learn RSA encryption fundamentals. Generate RSA keys and understand modular arithmetic.' },
    { day: 28, category: 'crypto', title: 'SSL Certificate Analysis', description: 'Examine SSL certificates. Use openssl to view and analyze certificate details.' },

    // Week 5: Reverse Engineering
    { day: 29, category: 'reverse', title: 'Binary Analysis Tools', description: 'Install IDA Free, Ghidra, or radare2. Learn basic navigation and disassembly.' },
    { day: 30, category: 'reverse', title: 'Static Analysis', description: 'Perform static analysis on a simple binary. Identify functions and control flow.' },
    { day: 31, category: 'reverse', title: 'Strings Analysis', description: 'Use the strings command to extract readable strings from binaries.' },
    { day: 32, category: 'reverse', title: 'Function Identification', description: 'Identify common functions (printf, strcpy, etc.) in disassembled code.' },
    { day: 33, category: 'reverse', title: 'Control Flow Graphs', description: 'Analyze control flow graphs. Understand branches, loops, and function calls.' },
    { day: 34, category: 'reverse', title: 'Crackme Challenge', description: 'Solve a beginner crackme challenge. Find the valid license key or bypass authentication.' },
    { day: 35, category: 'reverse', title: 'PE File Structure', description: 'Study PE (Portable Executable) file format. Understand headers, sections, and imports.' },

    // Week 6: Advanced Web Exploitation
    { day: 36, category: 'web', title: 'Blind SQL Injection', description: 'Learn blind SQLi techniques. Extract data using boolean-based and time-based attacks.' },
    { day: 37, category: 'web', title: 'SQLMap Automation', description: 'Master SQLMap tool. Automate SQL injection attacks and data extraction.' },
    { day: 38, category: 'web', title: 'Stored XSS', description: 'Exploit stored XSS vulnerabilities. Inject persistent payloads into databases.' },
    { day: 39, category: 'web', title: 'DOM-based XSS', description: 'Understand DOM-based XSS. Exploit client-side JavaScript vulnerabilities.' },
    { day: 40, category: 'web', title: 'SSRF Attack', description: 'Study Server-Side Request Forgery. Access internal services through vulnerable web apps.' },
    { day: 41, category: 'web', title: 'JWT Attacks', description: 'Analyze JSON Web Tokens. Exploit weak signing algorithms (none, HS256 to RS256).' },
    { day: 42, category: 'web', title: 'OAuth Vulnerabilities', description: 'Study OAuth 2.0 security issues. Understand redirect_uri manipulation and token theft.' },

    // Week 7: Linux Privilege Escalation
    { day: 43, category: 'other', title: 'SUID Binaries', description: 'Find and exploit SUID binaries. Use GTFOBins for privilege escalation techniques.' },
    { day: 44, category: 'other', title: 'Sudo Misconfigurations', description: 'Exploit sudo misconfigurations. Check sudo -l and abuse allowed commands.' },
    { day: 45, category: 'other', title: 'Kernel Exploits', description: 'Research kernel vulnerabilities. Use searchsploit to find exploits for kernel versions.' },
    { day: 46, category: 'other', title: 'Cron Jobs Exploitation', description: 'Exploit writable cron jobs. Gain root access through scheduled tasks.' },
    { day: 47, category: 'other', title: 'PATH Hijacking', description: 'Learn PATH variable exploitation. Hijack binaries called without full paths.' },
    { day: 48, category: 'other', title: 'Capabilities Abuse', description: 'Study Linux capabilities. Exploit binaries with dangerous capabilities set.' },
    { day: 49, category: 'other', title: 'NFS Misconfigurations', description: 'Exploit insecure NFS shares. Mount remote shares with no_root_squash.' },

    // Week 8: Windows Security
    { day: 50, category: 'other', title: 'Windows Enumeration', description: 'Learn Windows enumeration. Use systeminfo, whoami /all, and net commands.' },
    { day: 51, category: 'other', title: 'Pass the Hash', description: 'Study Pass-the-Hash attacks. Use NTLM hashes for authentication without passwords.' },
    { day: 52, category: 'other', title: 'Mimikatz Basics', description: 'Learn Mimikatz tool. Extract credentials from LSASS memory.' },
    { day: 53, category: 'other', title: 'PowerShell Exploitation', description: 'Study PowerShell for offensive security. Use PowerSploit or Empire frameworks.' },
    { day: 54, category: 'other', title: 'DLL Hijacking', description: 'Exploit DLL search order hijacking. Replace legitimate DLLs with malicious ones.' },
    { day: 55, category: 'other', title: 'Token Impersonation', description: 'Learn token manipulation. Use Incognito or Potato exploits for privilege escalation.' },
    { day: 56, category: 'other', title: 'Registry Exploitation', description: 'Exploit Windows Registry for persistence and privilege escalation.' },

    // Week 9: Advanced Binary Exploitation
    { day: 57, category: 'binary', title: 'ROP Chains', description: 'Learn Return-Oriented Programming. Build ROP chains to bypass DEP/NX.' },
    { day: 58, category: 'binary', title: 'Format String Bugs', description: 'Exploit format string vulnerabilities. Use %x, %n to read/write memory.' },
    { day: 59, category: 'binary', title: 'Heap Exploitation', description: 'Study heap-based buffer overflows. Understand heap metadata corruption.' },
    { day: 60, category: 'binary', title: 'ASLR Bypass', description: 'Learn ASLR bypass techniques. Use information leaks to defeat address randomization.' },
    { day: 61, category: 'binary', title: 'DEP/NX Bypass', description: 'Bypass Data Execution Prevention. Use ROP or ret2libc techniques.' },
    { day: 62, category: 'binary', title: 'Stack Canary Bypass', description: 'Defeat stack canaries. Leak canary values or use other bypass methods.' },
    { day: 63, category: 'binary', title: 'Use-After-Free', description: 'Exploit use-after-free vulnerabilities. Understand object lifetime issues.' },

    // Week 10: Wireless Security
    { day: 64, category: 'network', title: 'WiFi Reconnaissance', description: 'Learn wireless reconnaissance. Use airodump-ng to discover nearby networks.' },
    { day: 65, category: 'network', title: 'WPA Handshake Capture', description: 'Capture WPA/WPA2 handshakes. Use airmon-ng and airodump-ng.' },
    { day: 66, category: 'network', title: 'WiFi Password Cracking', description: 'Crack WPA passwords with aircrack-ng. Use wordlists for dictionary attacks.' },
    { day: 67, category: 'network', title: 'Evil Twin Attack', description: 'Create an evil twin access point. Perform man-in-the-middle on WiFi clients.' },
    { day: 68, category: 'network', title: 'WPS Attack', description: 'Exploit WPS vulnerabilities. Use Reaver for WPS PIN brute-forcing.' },
    { day: 69, category: 'network', title: 'Bluetooth Reconnaissance', description: 'Scan for Bluetooth devices. Use hcitool and bluez for enumeration.' },
    { day: 70, category: 'network', title: 'RFID Basics', description: 'Learn RFID/NFC security. Understand proximity card cloning and attacks.' },

    // Week 11: Web Application Advanced
    { day: 71, category: 'web', title: 'GraphQL Injection', description: 'Study GraphQL security. Exploit introspection and injection vulnerabilities.' },
    { day: 72, category: 'web', title: 'API Security Testing', description: 'Test REST API security. Check authentication, authorization, and rate limiting.' },
    { day: 73, category: 'web', title: 'WebSocket Security', description: 'Analyze WebSocket security. Intercept and manipulate WebSocket traffic.' },
    { day: 74, category: 'web', title: 'NoSQL Injection', description: 'Exploit NoSQL databases. Bypass authentication in MongoDB, CouchDB applications.' },
    { day: 75, category: 'web', title: 'Template Injection', description: 'Learn Server-Side Template Injection (SSTI). Exploit Jinja2, Twig, or similar.' },
    { day: 76, category: 'web', title: 'Deserialization Attacks', description: 'Exploit insecure deserialization. Achieve RCE through object injection.' },
    { day: 77, category: 'web', title: 'HTTP Request Smuggling', description: 'Study HTTP request smuggling. Exploit discrepancies in request parsing.' },

    // Week 12: Mobile Security
    { day: 78, category: 'other', title: 'Android APK Analysis', description: 'Decompile Android APKs. Use apktool and jadx for static analysis.' },
    { day: 79, category: 'other', title: 'Android Debugging', description: 'Debug Android apps with ADB. Use logcat and enable USB debugging.' },
    { day: 80, category: 'other', title: 'Root Detection Bypass', description: 'Bypass root detection in Android apps. Use Magisk Hide or Frida.' },
    { day: 81, category: 'other', title: 'SSL Pinning Bypass', description: 'Bypass SSL certificate pinning. Use Frida or objection for interception.' },
    { day: 82, category: 'other', title: 'iOS App Analysis', description: 'Analyze iOS applications. Extract IPA files and perform static analysis.' },
    { day: 83, category: 'other', title: 'Frida Basics', description: 'Learn Frida dynamic instrumentation. Hook functions and modify app behavior.' },
    { day: 84, category: 'other', title: 'Mobile API Interception', description: 'Intercept mobile app API traffic. Use Burp Suite or mitmproxy.' },

    // Week 13: Advanced Crypto & Forensics
    { day: 85, category: 'crypto', title: 'Padding Oracle Attack', description: 'Exploit CBC padding oracle vulnerabilities. Decrypt ciphertext without keys.' },
    { day: 86, category: 'crypto', title: 'RSA Weak Keys', description: 'Exploit weak RSA implementations. Factor small moduli or shared prime attacks.' },
    { day: 87, category: 'crypto', title: 'Diffie-Hellman MITM', description: 'Understand DH key exchange. Perform man-in-the-middle on weak implementations.' },
    { day: 88, category: 'other', title: 'Disk Forensics', description: 'Learn disk forensics. Use Autopsy or FTK Imager for evidence collection.' },
    { day: 89, category: 'other', title: 'Memory Forensics', description: 'Analyze memory dumps with Volatility. Extract processes, network connections, passwords.' },
    { day: 90, category: 'other', title: 'Steganography', description: 'Study steganography techniques. Hide and extract data from images and files.' },
    { day: 91, category: 'other', title: 'PCAP Analysis', description: 'Analyze packet captures. Reconstruct network sessions and extract files.' },

    // Week 14: Advanced Topics
    { day: 92, category: 'reverse', title: 'Malware Analysis', description: 'Perform basic malware analysis. Set up isolated environment and analyze behavior.' },
    { day: 93, category: 'reverse', title: 'Anti-Debugging Techniques', description: 'Study anti-debugging tricks. Identify and bypass IsDebuggerPresent checks.' },
    { day: 94, category: 'reverse', title: 'Code Obfuscation', description: 'Understand code obfuscation. De-obfuscate JavaScript or Python code.' },
    { day: 95, category: 'other', title: 'Container Escape', description: 'Learn Docker container escape techniques. Exploit misconfigurations for host access.' },
    { day: 96, category: 'other', title: 'Cloud Security Basics', description: 'Study AWS/Azure security. Understand S3 misconfigurations and IAM issues.' },
    { day: 97, category: 'web', title: 'Race Conditions', description: 'Exploit race condition vulnerabilities. Abuse TOCTOU (Time-of-Check to Time-of-Use).' },
    { day: 98, category: 'other', title: 'Social Engineering', description: 'Study social engineering techniques. Understand phishing, pretexting, and vishing.' },

    // Final Days: CTF & Practical
    { day: 99, category: 'other', title: 'CTF Platform Practice', description: 'Complete challenges on HackTheBox, TryHackMe, or PicoCTF. Apply all learned skills.' },
    { day: 100, category: 'other', title: 'Build Your Own Tool', description: 'Create a custom security tool. Could be a scanner, exploit, or automation script. Celebrate completing the challenge!' }
];
