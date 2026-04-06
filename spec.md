# Urban Planning Drone Inspection Service Page

## Current State
New project. No existing pages. Starting from scratch.

## Requested Changes (Diff)

### Add
- Full single-page service site with 14 content sections
- Sticky header with logo + nav links + "Request Quote" CTA button
- Hero section with city/drone background image, headline, subheadline, CTA
- Section 1: "Drone Data for Urban Planning and Infrastructure Decisions" (content block)
- Section 2: "Built for Complex Urban Environments" + "Planner-Friendly Technology" sub-block
- Section 3: "Prioritizing Safety in Urban Drone Operations"
- Section 4: "Our Urban Planning Drone Inspection Process" -- 5-step visual stepper
- Section 5: "Urban Planning Use Cases" -- 6-card grid (City Modeling, Corridor Mapping, Urban Asset Monitoring, Land Classification, Construction Planning, Environmental Review)
- Section 6: "Explore Real Urban Planning Drone Outputs" -- 3 image cards (Orthomosaic Map, 3D Model, GIS Data Layers) with generated placeholder images
- Section 7: "Operational Benefits of Drone-Based Urban Planning" -- 7-point benefit list
- Section 8: "Who Can Use Urban Planning Drone Services" -- 8-item audience list
- Section 9: "Smart City Data Integration" -- content block
- Section 10: "What You Receive After Inspection" -- 5-item deliverables list + 24-48hr turnaround note
- Section 11: "Why Choose Drone-as-a-Service" -- 6-point trust list
- Section 12: FAQ accordion -- 6 questions and answers
- Section 13: Lead-friendly quote form -- Name, Email, Phone, Project Type (dropdown), Message; submissions stored in backend
- Footer with logo, nav links, contact info

### Modify
N/A (new project)

### Remove
N/A (new project)

## Implementation Plan
1. Generate 3 placeholder images for drone output section (Orthomosaic Map, 3D Model, GIS Data Layers)
2. Generate Motoko backend with a `submitLead` function storing quote form submissions (name, email, phone, projectType, message, timestamp)
3. Build full React frontend:
   - Sticky header with smooth-scroll nav
   - Hero with overlay and CTA
   - All 14 content sections in order
   - 5-step process stepper
   - 6-card use cases grid
   - 3-card drone outputs gallery with generated images
   - Benefits and audience lists
   - FAQ accordion (expand/collapse)
   - Lead form wired to backend submitLead
   - Footer
