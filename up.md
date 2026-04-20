You are a senior frontend engineer, game UX/UI designer, and 3D interactive experience developer.

I already have an existing React + Vite + Three.js educational web project. 
You must UPGRADE and REFACTOR the existing project, not replace it with an unrelated new concept.

The current project already includes:
- App.jsx
- FactoryScene.jsx
- ControlPanel.jsx
- StatsPanel.jsx
- ExplanationPanel.jsx
- HistoryChart.jsx
- index.css
- a working 3D educational simulation about surplus value

Your task is to transform this existing project into a MUCH MORE POLISHED, BEAUTIFUL, GAME-LIKE, CLASSROOM-READY 3D WEB EXPERIENCE.

==================================================
PROJECT GOAL
==================================================

The app is for a classroom presentation about:

“The forms of appearance of surplus value in a market economy”

The final product must help students understand:
1. how surplus value is created in production
2. how it increases through:
   - absolute surplus value
   - relative surplus value
   - extra surplus profit / super surplus value
3. how it appears in the market economy as:
   - industrial profit
   - interest
   - rent

==================================================
IMPORTANT DEVELOPMENT APPROACH
==================================================

You must treat the uploaded project as the starting point.

1. First, analyze the existing structure and keep the same overall architecture if reasonable.
2. Improve the current components rather than discarding everything.
3. Keep the project runnable with:
   - npm install
   - npm run dev
4. Do not introduce a backend.
5. Do not use fake pseudocode.
6. Return ACTUAL updated code.

==================================================
MAIN UPGRADE TARGETS
==================================================

I want the upgraded project to feel like:
- a premium interactive educational simulation
- a real web game with levels
- a beautiful 3D classroom demo
- a polished UX/UI product, not just a student prototype

The final result must have:
- better UX flow
- better visual hierarchy
- more beautiful dark futuristic glassmorphism UI
- more cinematic 3D factory presentation
- better onboarding and guidance
- level progression
- pass / fail conditions
- clear win logic
- better animations and feedback
- more emotionally satisfying interactions

==================================================
GAME STRUCTURE: MUST HAVE LEVELS
==================================================

Turn the simulation into a level-based educational game.

The player must not just freely click controls.
The game must have multiple stages with objectives, pass conditions, fail conditions, and feedback.

Create a “Campaign” mode with 5 levels.

----------------------------------
LEVEL 1: Origin of Surplus Value
----------------------------------
Learning goal:
Show that workers create more value than the wages they receive.

Allowed controls:
- workers
- work hours
- wage per worker

Objective:
Create positive surplus value.

Pass condition:
- surplus_value > 0

Fail condition:
- surplus_value <= 0 after allowed attempts

Completion explanation:
Explain simply that surplus value comes from labor producing more value than wage cost.

----------------------------------
LEVEL 2: Absolute Surplus Value
----------------------------------
Learning goal:
Show that surplus value can increase by extending labor time.

Allowed controls:
- work hours
- wage per worker

Objective:
Increase surplus value mainly by increasing working hours.

Pass conditions:
- work_hours > base_work_hours
- productivity remains at baseline
- surplus_value reaches target threshold

Fail conditions:
- work hours not increased
- target not reached in limited attempts

Completion explanation:
Explain that increasing surplus value by extending the working day is absolute surplus value.

----------------------------------
LEVEL 3: Relative Surplus Value
----------------------------------
Learning goal:
Show that surplus value can increase through higher productivity without increasing working hours.

Allowed controls:
- productivity
- machine investment
- wage per worker
- keep work hours locked or capped at 8

Objective:
Increase surplus value while work hours do not exceed 8.

Pass conditions:
- work_hours <= 8
- productivity > base_productivity
- surplus_value reaches target threshold

Fail conditions:
- work hours exceed allowed limit
- productivity not sufficient
- target not reached

Completion explanation:
Explain that raising productivity in the same working time is relative surplus value.

----------------------------------
LEVEL 4: Extra Surplus Profit / Super Surplus Value
----------------------------------
Learning goal:
Show that a factory with productivity above the social average gets extra advantage.

Allowed controls:
- productivity
- workers
- machine investment
- social average productivity
- price per unit can stay fixed

Objective:
Achieve higher productivity than the social average and gain extra profit.

Pass conditions:
- productivity > social_average_productivity
- extra_profit > 0
- industrial_profit reaches target

Fail conditions:
- productivity does not exceed social average
- machine cost too high and destroys profit

Completion explanation:
Explain that superior productivity compared to the social average creates extra surplus profit.

----------------------------------
LEVEL 5: Forms of Appearance in Market Economy
----------------------------------
Learning goal:
Show that surplus value appears as industrial profit, interest, and rent.

Allowed controls:
- workers
- work hours
- wages
- productivity
- loan amount
- rent cost
- price per unit

Objective:
Run the factory successfully so that surplus value is distributed into:
- industrial profit
- interest
- rent

Pass conditions:
- surplus_value > 0
- interest > 0
- rent_cost > 0
- industrial_profit > 0

Fail conditions:
- no bank loan so there is no interest
- no rent so there is no rent form
- industrial profit becomes negative

Completion explanation:
Explain clearly that surplus value created in production appears in market economy as profit, interest, and rent.

==================================================
LEVEL SYSTEM UX REQUIREMENTS
==================================================

Add:
- a main menu
- campaign / level select screen
- level cards
- locked/unlocked levels
- clear mission objectives
- attempts counter
- pass / fail result modal
- “retry level” button
- “next level” button
- progress tracker
- optional star rating:
  - 1 star = pass
  - 2 stars = pass in fewer attempts
  - 3 stars = pass efficiently / high score

Each level must display:
- title
- theory topic
- current mission
- allowed controls
- pass conditions
- remaining attempts

==================================================
UX/UI DESIGN DIRECTION
==================================================

I want a BEAUTIFUL, MODERN, PREMIUM interface.

Design style:
- futuristic educational dashboard
- dark luxury background
- glassmorphism panels
- neon blue / cyan / violet accent system
- elegant spacing
- excellent typography
- subtle depth and blur
- rounded panels
- soft shadows
- glowing action buttons
- polished hover states
- animated counters
- animated stat cards
- premium result modal

Layout:
- top header with title, current level, progress, reset, help
- left panel = mission + controls
- center = 3D factory viewport
- right panel = live stats + explanation + score
- bottom = history timeline / chart / log

Visual UX details:
- clear hierarchy
- very readable labels
- economic terms translated into student-friendly wording
- visual emphasis on key metrics
- color coding:
  - profit / success = emerald
  - warning = amber
  - failure / loss = rose
  - educational info = cyan / blue

Microinteractions:
- slider movements should feel smooth
- button hover and press states
- animated progress bars
- animated number transitions
- modal fade/scale entrance
- subtle panel glow on focus
- success/failure transitions

==================================================
3D ART DIRECTION
==================================================

The 3D factory must be MUCH MORE BEAUTIFUL than a basic primitive prototype.

Keep it performant and stylized.
Do NOT require paid assets.
Use procedural/simple shapes if needed, but present them beautifully.

Desired 3D style:
- stylized low-poly industrial factory
- cinematic lighting
- strong sense of atmosphere
- modern clean educational look
- believable but not hyper-realistic

The 3D scene should include:
- factory floor
- production line
- machine zone
- worker zone
- crate / warehouse zone
- moving conveyor
- production indicators
- industrial props
- layered lighting and depth

Improve the scene with:
- better materials
- floor markings
- machine glow/emissive details
- moving belts / rotating gears / animated machine parts
- worker idle motion / subtle walking / bobbing
- crate movement during production
- more composition and scene balance
- background industrial walls, pipes, warning stripes, overhead lights

Camera:
- isometric or slightly orbitable camera
- beautiful framing
- limited but smooth orbit controls
- smooth zoom
- avoid disorienting movement

Lighting:
- key light + fill light + rim light
- stronger contrast
- atmospheric color balance
- subtle fog if appropriate
- shadows that make the scene feel premium

Optional polish:
- postprocessing if lightweight and stable
- bloom on emissive details
- floating labels or highlights over important machine zones
- subtle animated particles or production sparks if tasteful

==================================================
EDUCATIONAL VISUALIZATION
==================================================

Add visual teaching aids inside the UI:
- a “necessary labor vs surplus labor” bar
- a breakdown chart of:
  - wages
  - machine cost
  - interest
  - rent
  - industrial profit
- daily history chart
- explanatory badges:
  - Absolute Surplus Value
  - Relative Surplus Value
  - Extra Surplus Profit
  - Profit / Interest / Rent

After each production day:
- show a result modal
- explain WHY the player passed or failed
- explain WHICH economic concept they triggered
- explain in simple student-friendly language

==================================================
SIMULATION LOGIC
==================================================

Keep the logic understandable and educational.

Use or refine formulas like:

units_produced = workers * work_hours * productivity
revenue = units_produced * price_per_unit
wages_total = workers * wage_per_worker
machine_cost = productivity * machine_cost_factor
interest = loan_amount * 0.05
surplus_value = revenue - wages_total - machine_cost
industrial_profit = surplus_value - interest - rent_cost
extra_profit = max(0, (productivity - social_average_productivity) * workers * extra_profit_factor)

Also calculate:
- total labor hours
- necessary labor time
- surplus labor time

IMPORTANT:
Balance the formulas and level target thresholds so that all levels are realistically solvable and feel like puzzles, not random guesswork.

==================================================
TECH STACK
==================================================

Use:
- React
- Vite
- @react-three/fiber
- @react-three/drei
- optional framer-motion for UI animations
- optional recharts for charts
- optional lightweight postprocessing only if stable
- plain CSS or modular CSS
- no backend

==================================================
CODE QUALITY REQUIREMENTS
==================================================

- Use clean architecture
- Split components logically
- Keep components reusable
- Keep naming consistent
- Use modern React patterns
- Avoid unnecessary complexity
- Keep the code readable for a student project
- Preserve or improve the current file structure
- Fix any weak UX patterns in the existing code
- Make everything actually runnable

==================================================
OUTPUT FORMAT
==================================================

I need you to produce the upgrade in practical implementation form.

Return:

1. First, a short analysis of the CURRENT project structure and what should be improved
2. Then the NEW folder structure
3. Then the UPDATED code for every required file
4. Then any NEW files added
5. Then setup steps
6. Then npm install commands if new packages are required
7. Then a short explanation of:
   - level design
   - pass/fail logic
   - educational meaning
   - UX/UI design choices
   - 3D scene design choices

IMPORTANT:
- Do NOT give pseudocode
- Do NOT give only abstract suggestions
- Give real code
- Make sure imports match file names
- Make sure the project can run locally
- Keep the current project as the base and improve it professionally

Start with:
1. analysis of the existing project
2. improved folder structure
3. then output the updated code file by file