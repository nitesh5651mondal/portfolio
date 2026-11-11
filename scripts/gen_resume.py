#!/usr/bin/env python3
"""Generates resume.pdf for Nitesh Mondal into frontend/public."""
import os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas

OUT = "/app/frontend/public/resume.pdf"
INK = HexColor("#0A0A0A")
SUB = HexColor("#555555")
ACC = HexColor("#0090B8")
LINE = HexColor("#DDDDDD")

W, H = A4
c = canvas.Canvas(OUT, pagesize=A4)
y = H - 18 * mm

def mono(size=8):
    c.setFont("Courier-Bold", size)

def sans(size=9.5, bold=False):
    c.setFont("Helvetica-Bold" if bold else "Helvetica", size)

def draw_label(label):
    global y
    y -= 7 * mm
    mono(9)
    c.setFillColor(ACC)
    c.drawString(18 * mm, y, label)
    c.setStrokeColor(LINE)
    c.setLineWidth(0.6)
    c.line(18 * mm, y - 2.2 * mm, W - 18 * mm, y - 2.2 * mm)
    y -= 6 * mm

def wrap(text, font, size, max_w, x):
    words, lines, cur = text.split(), [], ""
    c.setFont(font, size)
    for w_ in words:
        t = (cur + " " + w_).strip()
        if c.stringWidth(t, font, size) <= max_w:
            cur = t
        else:
            lines.append(cur)
            cur = w_
    lines.append(cur)
    return lines

def para(text, size=9.3, leading=4.2, indent=0, color=INK, font="Helvetica"):
    global y
    max_w = W - 36 * mm - indent
    for ln in wrap(text, font, size, max_w, 18 * mm):
        c.setFont(font, size)
        c.setFillColor(color)
        c.drawString((18 + indent) * mm, y, ln)
        y -= leading * mm

# Header
sans(22, bold=True); c.setFillColor(INK)
c.drawString(18 * mm, y, "NITESH MONDAL")
y -= 6.5 * mm
mono(8.5); c.setFillColor(ACC)
c.drawString(18 * mm, y, "CLOUD COMPUTING  //  AI-ML ENGINEER  //  SOFTWARE DEVELOPMENT ENGINEER")
y -= 5 * mm
sans(8.5); c.setFillColor(SUB)
c.drawString(18 * mm, y, "Dhanbad, Jharkhand, India  |  +91 9608532973  |  mondalnitesh2000@gmail.com")
y -= 4.2 * mm
c.drawString(18 * mm, y, "LinkedIn: linkedin.com/in/nitesh-mondal-507b7736b  |  GitHub: github.com/nitesh5651mondal")
c.setFillColor(INK)

draw_label("## PROFESSIONAL SUMMARY")
para("Motivated Computer Science undergraduate with a strong foundation in Cloud Computing, Artificial "
     "Intelligence, Machine Learning, and Software Development. Experienced in building AI-powered applications, "
     "machine learning models, and full-stack web solutions through academic and internship projects. Passionate "
     "about solving real-world problems using cloud technologies, data-driven solutions, and modern software "
     "engineering practices. Seeking internship and entry-level opportunities as a Cloud Engineer, AI/ML Engineer, "
     "or Software Development Engineer.")

draw_label("## TECHNICAL SKILLS")
skills = [
    ("Programming", "Python, Java, C, JavaScript"),
    ("Web Technologies", "HTML5, CSS3, Flask"),
    ("Machine Learning", "Scikit-learn, Pandas, NumPy, Data Preprocessing, Predictive Modeling, Classification, Regression"),
    ("Cloud", "Google Cloud Platform (GCP), Cloud Fundamentals"),
    ("Databases", "SQL, MySQL"),
    ("Tools & Platforms", "Git, GitHub, VS Code"),
    ("Core Subjects", "Data Structures & Algorithms, DBMS, OOP, Computer Networks, Operating Systems"),
]
for k, v in skills:
    sans(9.3, bold=True); c.setFillColor(INK)
    c.drawString(18 * mm, y, k)
    sans(9.3); c.setFillColor(INK)
    lines = wrap(v, "Helvetica", 9.3, W - 36 * mm - 40 * mm, 18 * mm)
    c.drawString(58 * mm, y, lines[0])
    y -= 4.6 * mm
    for extra in lines[1:]:
        c.drawString(58 * mm, y, extra)
        y -= 4.6 * mm

draw_label("## EDUCATION")
sans(10, bold=True)
c.drawString(18 * mm, y, "Siksha 'O' Anusandhan (ITER), Bhubaneswar")
y -= 4.4 * mm
sans(9.3); c.setFillColor(SUB)
c.drawString(18 * mm, y, "B.Tech in Computer Science & Engineering  |  2025 - 2029")
y -= 4.4 * mm

draw_label("## INTERNSHIP EXPERIENCE")
sans(10, bold=True); c.setFillColor(INK)
c.drawString(18 * mm, y, "AI/ML Intern - ShadowFox")
sans(8.5); c.setFillColor(ACC)
c.drawString(140 * mm, y, "APR 2026 - MAY 2026")
y -= 4.6 * mm
for b in [
    "Developed machine learning applications using Python and Scikit-learn.",
    "Built predictive analytics and image classification solutions.",
    "Performed data preprocessing, feature engineering, and model evaluation.",
    "Worked on projects including Car Price Prediction System and Image Tagger.",
    "Used Git and GitHub for version control and project management.",
]:
    mono(8); c.setFillColor(ACC)
    c.drawString(19 * mm, y, ">")
    para(b, size=9.3, leading=4.4, indent=4, font="Helvetica")
y -= 1 * mm

draw_label("## FEATURED PROJECTS")
projects = [
    ("Gurukul AI", "AI-powered personalized learning platform with AI-based learning assistance, interactive "
                   "educational features and intelligent learning recommendations on a scalable architecture."),
    ("CivicConnect AI", "AI-enabled citizen grievance management platform to report and monitor civic issues, "
                        "built with Flask, Python, HTML5, CSS3 and JavaScript."),
    ("Face Recognition Attendance System", "Automated attendance monitoring using facial recognition and image "
                                           "processing to recognize and verify identities with improved accuracy."),
    ("Car Price Prediction System", "Machine learning regression model estimating vehicle prices, covering data "
                                    "cleaning, feature engineering and optimization with a real-time web interface."),
]
for name, desc in projects:
    sans(9.8, bold=True)
    c.drawString(18 * mm, y, name)
    y -= 4.4 * mm
    para(desc, size=9.3, leading=4.2, indent=4)
y -= 1 * mm

draw_label("## CERTIFICATIONS")
for cert in [
    "Oracle Cloud Infrastructure (OCI) AI Foundations Associate",
    "Google Cloud Skills Boost Certifications",
    "Google Cloud Arcade Facilitator Program Certifications",
    "Microsoft AI Skills Fest Certificate",
    "ShadowFox AI/ML Internship Certificate",
]:
    mono(8); c.setFillColor(ACC)
    c.drawString(19 * mm, y, "[+]")
    c.setFont("Helvetica", 9.3); c.setFillColor(INK)
    c.drawString(25 * mm, y, cert)
    y -= 4.3 * mm
y -= 1 * mm

draw_label("## LEADERSHIP & ACTIVITIES")
for it in ["Volunteer - SOA Proxima 6.0",
           "Active participant in technical communities and hackathons",
           "Competitive Programming and Open Source Learning"]:
    mono(8); c.setFillColor(ACC)
    c.drawString(19 * mm, y, ">")
    c.setFont("Helvetica", 9.3); c.setFillColor(INK)
    c.drawString(25 * mm, y, it)
    y -= 4.3 * mm
y -= 1 * mm

sans(8.5); c.setFillColor(SUB)
c.drawString(18 * mm, y, "Languages: English, Hindi  |  Open to Hybrid & Remote roles")

c.save()
print("resume.pdf written:", os.path.getsize(OUT), "bytes")
