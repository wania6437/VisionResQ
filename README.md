VisionResQ

AI-Guided Post-Disaster Damage Mapping and Relief Prioritization

VisionResQ is an AI-powered disaster intelligence platform designed to analyze post-disaster imagery, identify visible damage, and help responders prioritize affected areas for faster and more informed response.

Problem

After a disaster, responders often face a large amount of imagery and information from affected areas. Manually assessing this information can be slow, while AI predictions may require human verification before being used for critical decisions.

VisionResQ aims to connect damage assessment, human verification, priority mapping, and response planning in one workflow.

Key Features

Upload post-disaster imagery for analysis

AI-based damage detection and assessment

Before-and-after disaster imagery comparison

Structured damage findings

Damage severity and confidence information

Identification of affected infrastructure and objects

Priority-area identification

Human verification of AI findings

Support for rescue and mission planning

Centralized disaster-response information

VisionResQ Workflow

Disaster Imagery
       ↓
Image Ingestion
       ↓
AI Analysis
       ↓
Damage Detection
       ↓
Structured Findings
       ↓
Human Verification
       ↓
Priority Mapping
       ↓
Response / Mission Planning

Technology Stack

Frontend

React

Tailwind CSS

Backend

Django

FastAPI

PostgreSQL

AI & Data

YOLO / DETR

xBD / xView2

RescueNet

Mapping & Planning

Geospatial Maps

Mission Planning

Project Structure

VisionResQ/
├── backend/
│   └── visionresq_backend/
└── frontend/
    └── s34-frontend/

Core Modules

Damage Intelligence

Provides a structured view of detected damage and its severity.

Before / After Comparison

Helps responders observe changes between reference and post-disaster imagery.

AI Findings

Provides detailed observations from analyzed imagery, including damage and infrastructure-related impacts.

Priority Mapping

Helps identify areas that require greater attention based on analyzed findings.

Human-in-the-Loop Verification

Allows responders or domain experts to review AI-generated findings before they are used for response decisions.

Disaster Response Command

Provides a centralized view of affected areas, damage information, priorities, and response-related information.

Problem Statement

SOAIDEATHON-S34

AI-Guided Post-Disaster Damage Mapping and Relief Prioritization from Drone and Street Imagery

Theme: Disaster Management
Category: Software

Team

VisionResQ

Developed for Smart India Hackathon 2026.
