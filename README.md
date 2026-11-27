# Amr Mahdey — Apps

Three single-file web apps by **Amr Mahdey**, IT Support Specialist (BSc Business Information Systems, 2025). Each app is one self-contained HTML file — no backend, no build step, no external dependencies. Data is stored only in the visitor's own browser (localStorage). Just open a file, or use the live links below.

- **CV:** [Google Drive folder (English, Arabic, Italian)](https://drive.google.com/drive/folders/1dfm85pGSOzHmn1mXE0s1--tkgXp3lBit)
- **LinkedIn:** https://www.linkedin.com/in/amr-osama-mahdey-029868418
- **GitHub:** https://github.com/amrmahdey3-dotcom/it-support-portfolio

## 1. NetTools — Subnet Calculator & CCNA Practice

**Live:** https://amrmahdey3-dotcom.github.io/apps/nettools.html

A networking toolkit for studying and daily subnetting work.

- **IPv4 subnet calculator** — network, broadcast, usable hosts, first/last usable address, mask.
- **Subnetting practice quiz** — random networks with per-field checking and a saved score.
- **Binary conversion trainer** — decimal ↔ 8-bit binary, both directions, with a saved score.
- **VLSM calculator** — enter a base network and host counts, get the allocated subnets.
- **Wildcard mask calculator** — from a dotted mask or CIDR prefix.
- **IPv6 subnet calculator** — network, first/last address, total addresses, address type (global unicast, link-local, unique local, multicast, loopback, and more). Handles `::` compression.
- **CIDR aggregation (supernet) tool** — the smallest supernet covering a set of networks.
- **CCNA practice** — a 30-question quiz, 14 flashcards, and a **timed exam mode** (20 random questions, 30-minute countdown, full review with correct answers and explanations at the end).
- **Reference tables** — common ports, the 7 OSI layers, cable types, private vs public IPv4 ranges.
- **Subnetting cheat sheet** — /16, /20, /24–/30 with masks and usable hosts.
- **My Progress panel** — saved quiz, practice, and exam scores.
- **"Networking work in this project" section** — every tool and concept in the app, explained with the networking skill it demonstrates.

## 2. Job Hunt Hub — CV, Applications & Accounts in One Place

**Live:** https://amrmahdey3-dotcom.github.io/apps/job-hunt-hub.html

A personal job-search tracker. Fill it with your own data — it starts empty.

- **Profile & CV** — name, title, summary, skills, experience, education; print the CV to PDF (A4).
- **Applications** — add and track applications (company, title, site, date, status, notes, job link) with a live stats dashboard, status filters, text search, and a Table / Board (kanban) view.
- **Follow-up reminders** — a "follow up on" date per application, with a due list.
- **Interview dates** — date and time per application, with upcoming interviews highlighted.
- **Interview prep** — checklist plus 12 common IT Support interview questions with space for your own answers.
- **Offer comparison** — salary, currency, location, work mode, and benefits per offer, compared side by side.
- **Email templates** — application, follow-up, and post-interview thank-you templates, ready to copy.
- **Accounts** — track your profiles across job sites.
- **Documents & links** — your CVs, LinkedIn, GitHub, and portfolio in one place.
- **Daily goal & streak** — target applications per day, today's progress, and a consecutive-day streak.
- **Backup** — download a JSON backup, restore it, load demo data to see how it looks, or clear everything. No passwords are stored here — logins live in your password vault.

## 3. HR Application (Arabic) — A Complete HR System

**Live:** https://amrmahdey3-dotcom.github.io/apps/hr-application.html

A complete HR system for a small business. Arabic interface (RTL). Data stays in the browser; it ships with clearly-marked demo data.

- **الرئيسية (Dashboard)** — employee count, present today, pending leave requests, active advances, a monthly summary, and an alerts card (documents expiring soon, low leave balances).
- **الموظفون (Employees)** — add, edit, and search employees: name, job title, department, monthly salary, leave balance, contract end date.
- **الأقسام (Departments)** — manage departments (name + manager) and assign employees to them.
- **الحضور (Attendance)** — daily attendance by date: present / absent / late, check-in and check-out times, and overtime hours per employee.
- **الساعات الإضافية (Overtime)** — a standalone overtime log (employee, date, hours, note) with monthly totals; overtime pay feeds into payroll.
- **الإجازات (Leave)** — leave requests (annual / sick / other). Approving a request automatically deducts the days from the employee's leave balance.
- **السلف (Advances)** — record advances with monthly installments; track paid and remaining amounts.
- **الرواتب (Payroll)** — full monthly payroll per employee: basic salary + allowances + overtime pay (hours × salary ÷ 30 ÷ 8 × 1.5) − insurance − penalties + bonuses − advance installment = net salary, with a printable payslip.
- **الجزاءات والمكافآت (Penalties & Bonuses)** — penalties reduce and bonuses increase that month's net salary.
- **المستندات والعقود (Documents & Contracts)** — per-employee documents (contract, national ID, certificate) with issue and expiry dates and status badges.
- **تقييم الأداء (Performance evaluation)** — 4 criteria scored 1–5 (quality, attendance, teamwork, initiative) with an overall average, notes, and per-employee history.
- **التقارير (Reports)** — monthly report per employee using the full payroll formula, plus CSV export for employees, payroll, and attendance.

## How to use

1. Clone or download this repository.
2. Open any of the three `.html` files in a browser — that is all it takes.
3. Or visit the live links above (GitHub Pages).

## Project structure

```text
apps/
├── nettools.html           NetTools — networking toolkit
├── job-hunt-hub.html       Job Hunt Hub — CV & job-search tracker
├── hr-application.html     HR Application — small-business HR (Arabic)
└── README.md               This file
```

## Skills demonstrated

Subnetting and VLSM, IPv6 addressing, binary math, OSI model, ports and protocols, cabling, DHCP/DNS fundamentals, CCNA-level networking, front-end development (HTML, CSS, JavaScript, localStorage), and building practical tools for IT support and HR work.

---

Developed by Amr Mahdey
