#!/usr/bin/env python3
"""Run from repo root with reportlab installed to regenerate the public CV."""
import re
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

def text(x,y,s,size=11,font='Helvetica',color='#262b23'):
    c.setFillColor(HexColor(color)); c.setFont(font,size); c.drawString(x,y,s)
def block(y,s,limit=485,size=10):
    for line in simpleSplit(s,'Helvetica',size,limit):
        text(52,y,line,size); y -= 14
    return y
source=open('src/profile.ts', encoding='utf-8').read()
experience=re.findall(r"company: '([^']+)', role: '([^']+)', dates: '([^']+)', summary: '([^']+)'",source)
training=re.findall(r"school: '([^']+)', subject: '([^']+)', dates: '([^']+)'",source)
assert len(experience)==4 and len(training)==2
c=Canvas('public/resume.pdf', pagesize=A4, invariant=1)
c.setTitle('Samnan Siddique | Public CV')
c.setAuthor('Samnan Siddique')
c.setFillColor(HexColor('#e5edcd')); c.rect(0,705,A4[0],137,fill=1,stroke=0)
text(52,785,'Samnan Siddique',34,'Helvetica-Bold')
text(52,758,'Full-stack engineer | Co-founder, Everlabs Global',13,'Helvetica-Bold')
text(52,737,'Kathmandu, Nepal  |  samnan@everlabsglobal.com  |  github.com/x0samnan',10)
text(52,673,'EXPERIENCE',11,'Helvetica-Bold','#45621c')
y=647
for company,role,dates,summary in experience:
    text(52,y,company,13,'Helvetica-Bold')
    c.setFillColor(HexColor('#454d3e')); c.setFont('Helvetica',10);c.drawRightString(542,y,dates)
    text(52,y-16,role,11,'Helvetica-Bold')
    y=block(y-32,summary)-10
text(52,y,'EDUCATION',11,'Helvetica-Bold','#45621c')
y-=23
for school,subject,dates in training:
    text(52,y,school,12,'Helvetica-Bold')
    c.setFillColor(HexColor('#454d3e'));c.setFont('Helvetica',10);c.drawRightString(542,y,dates)
    text(52,y-16,subject,10)
    y-=44
text(52,y,'SELECTED WORK',11,'Helvetica-Bold','#45621c')
y-=21
text(52,y,'Everlabs project scope estimator',11,'Helvetica-Bold')
text(52,y-15,'Interactive app scoping; estimates are illustrative, not delivery commitments.',10)
c.linkURL('https://www.everlabsglobal.com/#estimator',(52,y-2,242,y+10),relative=0)
y-=39
text(52,y,'Credit card fraud detection',11,'Helvetica-Bold')
text(52,y-15,'A Python learning notebook using logistic regression for transaction classification.',10)
c.linkURL('https://github.com/x0samnan/CC-Fraud-Detection',(52,y-2,226,y+10),relative=0)
assert y > 80
c.setStrokeColor(HexColor('#bec8b5')); c.line(52,63,543,63)
text(52,44,'samnan.me',9)
c.linkURL('https://samnan.me',(52,42,108,55),relative=0)
c.save()
