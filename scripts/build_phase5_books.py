#!/usr/bin/env python3
import json
import os
import re

def clean_no_em_dash(s):
    if not s:
        return ""
    # Remove em-dash, en-dash, double dash
    res = re.sub(r'[\u2014\u2013]', ', ', s)
    res = res.replace(' -- ', ', ').replace('--', ', ')
    return res.strip()

print("Builder initialized.")
