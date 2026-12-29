---
name: ALS Engineering
description: A job site in dark steel and cast concrete, with one safety yellow that marks what to press and how far along you are.
colors:
  night-steel: "#101923"
  safety-yellow: "#f2b01e"
  safety-yellow-light: "#ffcd5c"
  white: "#ffffff"
  white-pressed: "#d3dbe3"
  cast-concrete: "#c4c6c5"
  dark-concrete: "#21272e"
  storm: "#141c25"
  slate-text: "#38434f"
  mist-text: "#b4bfca"
  concrete-rule: "#7f8689"
  field-edge: "#59646f"
  frame-steel: "#46515b"
  error-edge: "#a01d15"
  error-text: "#861410"
typography:
  display:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(48px, 6.7vw, 116px)"
    fontWeight: 700
    lineHeight: 0.96
    letterSpacing: "-0.022em"
  statement:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(38px, 5.6vw, 92px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(42px, 5vw, 78px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.018em"
  lead:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(28px, 3vw, 46px)"
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  row-title:
    fontFamily: "Barlow Semi Condensed, sans-serif"
    fontSize: "clamp(24px, 2vw, 31px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: "3px"
spacing:
  button-gap: "12px"
  gutter: "clamp(20px, 3.34vw, 64px)"
  section: "clamp(80px, 10vw, 160px)"
components:
  button-quote:
    backgroundColor: "{colors.safety-yellow}"
    textColor: "{colors.night-steel}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
    height: "58px"
  button-quote-hover:
    backgroundColor: "{colors.safety-yellow-light}"
    textColor: "{colors.night-steel}"
  button-whatsapp:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-steel}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
    height: "58px"
  button-whatsapp-hover:
    backgroundColor: "{colors.white-pressed}"
    textColor: "{colors.night-steel}"
  button-call:
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
    height: "58px"
  button-call-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-steel}"
  button-on-concrete:
    backgroundColor: "{colors.night-steel}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
    height: "58px"
  button-on-concrete-hover:
    backgroundColor: "{colors.safety-yellow}"
    textColor: "{colors.night-steel}"
  button-outline:
    textColor: "{colors.night-steel}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "14px 28px"
    height: "58px"
  button-outline-hover:
    backgroundColor: "{colors.night-steel}"
    textColor: "{colors.white}"
  service-chip:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-steel}"
    rounded: "{rounded.control}"
    padding: "14px 10px"
  service-chip-selected:
    backgroundColor: "{colors.night-steel}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night-steel}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
    height: "56px"
  project-frame:
    backgroundColor: "{colors.frame-steel}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    padding: "8px"
---

# Design System: ALS Engineering

## Overview

**Creative North Star: "The Working Job Site"**

The site looks like the place where the work happens: dark steel, cast concrete with its round tie-holes, a steel beam with photos hung from it. The materials are real and quiet. The visitor gets to operate things: scroll to repair a 3D building, turn it, stop the rain, swing the project photos along the beam.

It must always read as professional, smart and trustworthy. That means very few colours, large plain headlines, straight edges, real photographs, and approvals stated exactly as they are held. It is never colourful, cartoonish or like a children's website.

Two ways to make contact, requesting a quote and WhatsApp, carry equal weight. So do the four services: Waterproofing, Scaffolding, Roofing and Renovation.

**Key Characteristics:**
- Dark steel and textured concrete sections, never plain white ones.
- One bright colour, yellow, kept for controls and progress.
- Big semi-condensed headlines over simple, readable text.
- The company's own site photographs, shown large.
- Interaction that explains the work: a building being repaired, photos hung from a beam.

## Colors

Mostly near-black blue steel and grey concrete, with a single safety yellow.

### Primary
- **Safety Yellow** (#f2b01e): the main action button, the progress lines, and the marker on a selected or highlighted control. Always carries dark text, never white.
- **Safety Yellow Light** (#ffcd5c): the yellow button when the pointer is over it.

### Neutral
- **Night Steel** (#101923): the page background, header, footer and photo overlays. Also the text and button colour on concrete.
- **Storm** (#141c25): the background behind the 3D building, before the weather clears.
- **Dark Concrete** (#21272e): the base colour under the dark concrete texture, used for process steps and projects.
- **Cast Concrete** (#c4c6c5): the base colour under the light concrete texture, used for the company statement, the problem finder and the enquiry form.
- **White** (#ffffff): text on dark sections, WhatsApp buttons, and the inside of form fields.
- **White Pressed** (#d3dbe3): white buttons under the pointer, and short text under process steps.
- **Slate Text** (#38434f): secondary text on light concrete.
- **Mist Text** (#b4bfca): secondary or unselected text on dark sections.
- **Concrete Rule** (#7f8689): thin dividing lines on light concrete.
- **Field Edge** (#59646f): borders of form fields and service chips.
- **Frame Steel** (#46515b): the frames around hung project photos.
- **Error Edge** (#a01d15) and **Error Text** (#861410): form mistakes only.

### Named Rules

**The Yellow Means Go Rule.** Yellow is for actions and progress only: something you can press, the control you are on, or how far along you are. It is never decoration, a background or a text highlight. The crane in the 3D scene is an illustrated object, so its yellow is allowed.

**The No White Walls Rule.** No section has a plain white background. Sections are night steel, dark concrete, light concrete or a photograph. White is only for text and for things you press or type into.

## Typography

**Display Font:** Barlow Semi Condensed (falls back to sans-serif), weights 600 and 700
**Body Font:** Public Sans (falls back to sans-serif)

The headline font is sturdy and slightly narrow, like site signage. The text font is plain and easy to read. No third font is used.

### Hierarchy
- **Display** (700, clamp(48px, 6.7vw, 116px), line height 0.96): the one main headline at the top of a page.
- **Statement** (700, clamp(38px, 5.6vw, 92px), line height 1.04): the company statement on concrete, limited to 21em wide.
- **Headline** (700, clamp(42px, 5vw, 78px), line height 1.02): section headings. The 3D building chapters use a larger version, clamp(46px, 6vw, 104px).
- **Lead** (600, clamp(28px, 3vw, 46px), line height 1.24): the opening paragraph on a service page, limited to 32em wide.
- **Title** (700, 26px, line height 1.25): process step headings.
- **Row Title** (600, clamp(24px, 2vw, 31px), line height 1.2): rows that open in the problem finder.
- **Body** (400, 18px, line height 1.6): normal text, usually kept to 26em to 34em wide. Introductory lines go up to 20px or 22px.
- **Button** (700, 18px): button wording.
- **Label** (600, 16px): photo captions, header links and progress labels.

**The Plain Words Rule.** Headings use normal sentence case and say what the section does. There are no small labels above headings and no all-capitals text.

## Layout

Content sits in a centred area up to 1680px wide, with side margins of clamp(20px, 3.34vw, 64px). Sections have generous space above and below, clamp(80px, 10vw, 160px). Buttons in a row are 12px apart.

The problem finder and the enquiry form use two columns in a 5 to 6 ratio, separated by a vertical concrete joint. Process steps sit side by side in columns at least 210px wide. The projects rail runs the full width of the screen and scrolls sideways.

The opening photo fills the first screen with the headline lower left and the four-service list lower right. The approvals strip sits directly under it.

Breakpoints:
- **1360px and below:** header links move into a full-screen menu.
- **1080px and below:** the footer becomes two columns.
- **860px and below:** columns stack and a 58px bar stays at the bottom with Quote, WhatsApp and Call at equal size.
- **600px and below:** form fields, footer and send buttons go full width.

**The Equal Four Rule.** The four services always appear together at the same size and style. Highlighting one is temporary, because it is selected or is the current page. On a service page, the other three are linked at equal size.

## Elevation & Depth

The page is mostly flat. Depth comes from materials and photographs, not from floating cards. Dark layers over photographs keep the text readable.

### Shadow Vocabulary
- **Hung photo** (`box-shadow: 0 26px 40px -16px #000b`): only on project frames, because they really hang in front of the wall.
- **Concrete panel edge** (`box-shadow: inset 0 26px 50px -30px #0008`): a soft shade along the top of light concrete sections.
- **Header line** (`box-shadow: 0 1px 0 #ffffff2e`): a thin line under the header after scrolling.

**The Reason to Lift Rule.** An object gets a drop shadow only if it is physically hanging or standing in the scene. Buttons, fields and text blocks stay flat.

## Shapes

Edges are straight and square, like cut material. Buttons, fields and chips have barely softened corners (3px). Photographs and photo frames have square corners.

Lines are structural. Thin 1px rules separate rows, 2px to 4px lines show progress, and a 3px joint divides concrete panels. Round tie-holes appear only along the top and bottom of light concrete sections, spaced about 480px apart.

Icons are simple 2px line drawings: arrows, and a plus that turns into a cross.

## Components

### Buttons
Solid, square and easy to hit: 58px tall (52px in the opening section on phones), 14px by 28px padding, 3px corners.
- **Request a quote:** yellow with dark text, turning lighter yellow under the pointer.
- **WhatsApp:** white with dark text, turning pale grey under the pointer. Same size as the quote button and directly beside it.
- **Call:** white outline over a see-through dark fill, turning solid white under the pointer.
- **On light concrete:** the main button is night steel with white text, turning yellow under the pointer. The second is a night steel outline that fills in.
- **Pressed and focused:** pressing moves the button down 1px. Keyboard focus shows a 3px outline with a 3px gap, yellow on dark sections and night steel on concrete.

**The Two Doors Rule.** Wherever the site asks for contact in its main sections, quote and WhatsApp are offered together at the same size. On phones the bottom bar keeps both, plus Call, in reach.

### Service chips
White tiles in the enquiry form. Visitors can choose more than one. Selected chips turn night steel with white text and a 5px yellow edge at the bottom.

### Filters
Text-only choices with a 3px underline on the selected one: yellow on dark sections, night steel on concrete.

### Form fields
White fields with a 1px Field Edge border, at least 56px tall, with a bold label above. A mistake gives the field a 2px red border and a plain sentence below saying how to fix it.

### Navigation
See-through over the opening photo, then solid night steel after scrolling, when it shrinks from 88px to 72px. Links gain a 2px underline that draws across. WhatsApp, the phone number and the quote button sit at the right. The small-screen menu lists everything in large headline type.

### Problem finder
Rows that open one at a time, with a matching site photograph beside them. The open row has a thick dark line above it and its plus turns into a cross. Its button carries the chosen topic into the enquiry form. Each photo has a caption saying what it shows.

### Service list on the opening photo
Four large names separated by lines. The current line fills with yellow for the 6 seconds its photo is shown. Pointing at a name holds its photo. A "Pause photos" control is always there.

### The 3D building (signature)
Scrolling takes a leaking building through six stages: the problem, scaffolding, waterproofing, roofing, renovation and handover. A yellow line shows progress, and any stage name can be pressed to jump there. Visitors can drag or use the arrow buttons to turn the building, and stop or start the rain. Colours stay realistic: grey walls, steel poles, red-brown boards and tiles, green membrane. It is an illustration, never presented as a finished project. If it cannot load, a site photograph takes its place.

### The projects rail (signature)
Project photos hang on wires from a steel beam and swing gently, up to 7 degrees, when the rail moves. Frames are 8px steel with a caption, and turn yellow under the pointer. Pressing one opens a larger view. A yellow bar shows how far along the rail you are.

### Movement
Movement starts quickly and settles softly (`cubic-bezier(.16,1,.3,1)`). Button colours change in 0.25 seconds. Photos wipe upward in 1.3 seconds. For visitors who ask their device for less motion, photos stop changing by themselves, the swing is off and the rain stays still. Everything still works.

## Do's and Don'ts

### Do:
- **Do** use yellow (#f2b01e) only for actions and progress, with dark text on it.
- **Do** give every new section a steel, concrete or photographic background.
- **Do** show the quote and WhatsApp buttons side by side at the same size.
- **Do** give all four services the same size, style and amount of space.
- **Do** use the company's own site photographs, with captions that say only what is visible.
- **Do** word registrations and approvals exactly as they are held.
- **Do** make interactive parts explain the work, and keep a button or keyboard alternative to dragging.
- **Do** keep a pause control on anything that moves by itself, and respect the reduced motion setting.

### Don't:
- **Don't** use plain white section backgrounds.
- **Don't** add a second bright colour, or give each service its own colour.
- **Don't** use yellow as decoration. The crane is the only exception, because it is an illustrated object.
- **Don't** use stock or computer-generated pictures as if they were completed projects.
- **Don't** invent testimonials, project names, certificates, prices, figures or client names.
- **Don't** use rounded, bouncy or cartoon styling. Corners stay at 3px or square.
- **Don't** put floating shadows on buttons, fields or text blocks.
- **Don't** use yellow text or yellow outlines on light concrete. They are too faint there, so use night steel (#101923).
