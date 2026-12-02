The OS (Operating System) module is a built-in Node.js module.

It gives information about the computer's operating system and hardware.

- Which operating system is running? (Windows, Linux, macOS)
- How many CPU cores are available?
- How much RAM does the computer have?
- What is the computer's hostname?
- How much free memory is available?
- Which user is currently logged in?


Important OS Module Methods
No.	Method	Explanation
1	os.platform()	Returns the operating system platform, such as win32, linux, or darwin.
2	os.arch()	Returns the CPU architecture, such as x64 or arm64.
3	os.type()	Returns the operating system name, such as Windows_NT or Linux.
4	os.release()	Returns the operating system version or release number.
5	os.hostname()	Returns the computer's hostname.
6	os.homedir()	Returns the current user's home directory.
7	os.tmpdir()	Returns the directory used for temporary files.
8	os.userInfo()	Returns information about the current logged-in user.
9	os.totalmem()	Returns the total RAM of the computer in bytes.
10	os.freemem()	Returns the available free RAM in bytes.
11	os.uptime()	Returns how long the system has been running, in seconds.
12	os.cpus()	Returns information about the CPU cores.
13	os.loadavg()	Returns system load averages (mainly useful on Linux/macOS).
14	os.networkInterfaces()	Returns information about network interfaces and IP addresses.
15	os.EOL	Returns the operating system's line-ending character.
16	os.endianness()	Returns the CPU byte order (BE or LE).
17	os.constants	Provides operating-system-related constants.