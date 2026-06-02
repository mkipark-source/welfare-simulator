import streamlit as st
import streamlit.components.v1 as components
import os

# 1. Page Configuration
st.set_page_config(
    page_title="능동형 복지 알림 & AI 챗봇 시뮬레이터",
    page_icon="📱",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# 2. Styling to Hide Streamlit Elements & Force Full-screen Iframe
hide_style = """
    <style>
    #MainMenu {visibility: hidden;}
    footer {visibility: hidden;}
    header {visibility: hidden;}
    .block-container {
        padding-top: 0rem !important;
        padding-bottom: 0rem !important;
        padding-left: 0rem !important;
        padding-right: 0rem !important;
    }
    iframe {
        width: 100% !important;
        height: 100vh !important;
        border: none !important;
    }
    body {
        margin: 0;
        overflow: hidden;
    }
    </style>
"""
st.markdown(hide_style, unsafe_allow_html=True)

# 3. Read Single-File HTML Bundle
dist_html_path = os.path.join(os.path.dirname(__file__), "dist", "index.html")

if os.path.exists(dist_html_path):
    with open(dist_html_path, "r", encoding="utf-8") as f:
        html_content = f.read()
    
    # Render React Application inside Streamlit
    components.html(html_content, height=900, scrolling=False)
else:
    st.error("React build file not found. Please run 'npm run build' to bundle the application.")
    st.info("If you are deploying on Streamlit Cloud, ensure that the 'dist/' directory is checked in and pushed to your GitHub repository.")
