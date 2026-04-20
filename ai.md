You are an expert frontend developer and interactive 3D educational app designer.

Create a COMPLETE, RUNNABLE web project for a 3D educational simulation called:

“Factory of Surplus Value 3D”

## Main purpose
This web app is for a classroom presentation about:
“The forms of appearance of surplus value in a market economy.”

The app must help students understand:
1. how surplus value is produced in a factory
2. how it appears as:
   - industrial profit
   - interest
   - rent
3. the difference between:
   - absolute surplus value
   - relative surplus value
   - extra surplus profit / super surplus value

## Tech stack
Use:
- React
- Vite
- Three.js
- plain CSS or simple modern CSS
Do not use heavy backend.
Everything must run locally with npm install and npm run dev.

## App concept
This is NOT just a static webpage.
It must be an interactive 3D simulation.

Layout:
- left panel: controls
- center: 3D factory scene
- right panel: economic statistics
- bottom or center button: “Run Production Day”
- popup or panel: theoretical explanation after each round

## 3D scene requirements
Create a simple low-poly 3D factory using Three.js:
- factory floor
- basic machines
- worker figures made from simple shapes
- storage area with crates
- optional conveyor belt
- simple lighting and camera
- camera can be fixed isometric or slightly orbitable

The 3D scene does not need realistic assets.
Primitive shapes are enough, but it should look like a factory.

## User controls
The player must be able to adjust:
- number of workers
- working hours per day
- wage per worker
- productivity level
- bank loan amount
- rent / land cost
- social average productivity
- price per unit

Use sliders, number inputs, or range controls.

## Simulation behavior
When the user clicks “Run Production Day”:
1. play a short animation for 3 to 5 seconds
2. workers should move slightly
3. machine parts should rotate or move
4. crates/products should appear or move
5. then calculate and show the results

## Required economic outputs
Display:
- units produced
- revenue
- total wages
- machine cost
- interest payment
- rent
- surplus value
- industrial profit
- necessary labor time
- surplus labor time

## Educational logic
Explain clearly:

### Absolute surplus value
If working hours increase while wages do not increase proportionally,
show that this is absolute surplus value.

### Relative surplus value
If productivity increases through machinery while work hours stay similar,
show that this is relative surplus value.

### Extra surplus profit
If player productivity is above social average productivity,
show that this creates extra surplus profit.

### Forms of appearance
After production, explain that surplus value appears as:
- industrial profit
- interest
- rent

## Suggested formulas
Keep formulas simple and educational:

units_produced = workers * work_hours * productivity
revenue = units_produced * price_per_unit
wages_total = workers * wage_per_worker
machine_cost = productivity * 10
interest = loan_amount * 0.05
surplus_value = revenue - wages_total - machine_cost
industrial_profit = surplus_value - interest - rent_cost

Also estimate:
- necessary labor time
- surplus labor time

## UI requirements
- clean, modern, classroom-friendly design
- clear typography
- animated number updates if possible
- explanation panel using simple language
- colored cards for key indicators
- a chart for day-by-day history if possible

## Output requirements
Provide:
1. full folder structure
2. full React + Vite project code
3. all components
4. all Three.js scene code
5. CSS
6. setup instructions
7. npm commands
8. brief explanation of how the educational logic works

## Important rules
- Do not give pseudocode
- Give actual runnable code
- Make sure imports are correct
- Make sure the project runs with npm install and npm run dev
- Keep the code reasonably simple and readable
- Use only frontend code
- Do not require a backend

Start by generating the full folder structure and then all source files.