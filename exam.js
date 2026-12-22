// Math AI SL: 60 self-written questions at Paper 1 level. Every answer line is worth 1 mark: M method, A answer, R reason.
const EXAM=[
{
"area": "Number and finance",
"title": "Bounds and percentage error",
"stem": "A rectangular field is measured as 84 m by 52 m, each correct to the nearest metre.",
"parts": [
[
"Write down the lower bound and the upper bound of the 84 m side.",
[
"A 83.5 m",
"A 84.5 m"
]
],
[
"Find the largest possible perimeter of the field.",
[
"M 2 × (84.5 + 52.5)",
"A 274 m"
]
],
[
"The exact perimeter is 271.2 m. Find the percentage error when the measured sides are used to calculate the perimeter.",
[
"M (272 − 271.2) ÷ 271.2 × 100",
"A 0.295%"
]
]
],
"hint": "Nearest metre: go 0.5 down and 0.5 up. For the error, divide by the exact value."
},
{
"area": "Number and finance",
"title": "Standard form in context",
"stem": "One grain of sand has a mass of 6.7 × 10⁻⁴ g. Part of a beach contains 4.5 × 10¹¹ grains.",
"parts": [
[
"Find the total mass of the sand in kilograms. Give your answer in the form a × 10ᵏ, where 1 ≤ a < 10 and k is an integer.",
[
"M 6.7 × 10⁻⁴ × 4.5 × 10¹¹ (= 3.015 × 10⁸ g)",
"M divide by 1000",
"A 3.02 × 10⁵ kg (3.015 × 10⁵)"
]
],
[
"A truck can carry 1.8 × 10⁴ kg. Find the smallest number of trips needed to move all the sand.",
[
"M 3.015 × 10⁵ ÷ (1.8 × 10⁴) = 16.75",
"A 17 trips"
]
]
],
"hint": "The mass is in grams, but the question asks for kilograms. A part of a trip is still a trip."
},
{
"area": "Number and finance",
"title": "Arithmetic sequence: training plan",
"stem": "Kai trains for a race. He runs 4 km in week 1 and 5.5 km in week 2. Each week he runs 1.5 km more than in the week before.",
"parts": [
[
"Find how far he runs in week 10.",
[
"M 4 + 9 × 1.5",
"A 17.5 km"
]
],
[
"Find the total distance he runs in the first 10 weeks.",
[
"M 10 ÷ 2 × (4 + 17.5)",
"A 108 km (107.5)"
]
],
[
"Find the first week in which his total distance is more than 300 km.",
[
"M n ÷ 2 × (2 × 4 + (n − 1) × 1.5) > 300",
"A n > 17.9 (or S₁₇ = 272 and S₁₈ = 301.5)",
"A week 18"
]
]
],
"hint": "“In week 10” is a term. “Total” is a sum. For (c), use a table on your calculator and look for 300."
},
{
"area": "Number and finance",
"title": "Arithmetic sequence from two terms",
"stem": "In an arithmetic sequence, the 5th term is 23 and the 12th term is 58.",
"parts": [
[
"Find the common difference and the first term.",
[
"M 7d = 58 − 23",
"A d = 5",
"A u₁ = 3"
]
],
[
"Find how many terms of the sequence are less than 500.",
[
"M 3 + (n − 1) × 5 < 500",
"A 100"
]
],
[
"Find the sum of all these terms.",
[
"M 100 ÷ 2 × (2 × 3 + 99 × 5)",
"A 25,100 (25,050)"
]
]
],
"hint": "From the 5th to the 12th term there are 7 steps."
},
{
"area": "Number and finance",
"title": "Geometric sequence: medicine",
"stem": "A patient takes 160 mg of a medicine. Every hour, the amount of medicine in the body falls by 18%.",
"parts": [
[
"Write down the common ratio of this geometric sequence.",
[
"A 0.82"
]
],
[
"Find the amount in the body after 5 hours.",
[
"M 160 × 0.82⁵",
"A 59.3 mg"
]
],
[
"The patient can take another dose when the amount is less than 10 mg. Find the least number of complete hours the patient must wait.",
[
"M 160 × 0.82ⁿ < 10",
"A n > 13.97…",
"A 14 hours"
]
]
],
"hint": "A fall of 18% leaves 82%. After 5 hours you have multiplied 5 times."
},
{
"area": "Number and finance",
"title": "Geometric series: video views",
"stem": "A video gets 250 views on day 1. Each day it gets 1.4 times as many views as on the day before.",
"parts": [
[
"Find the number of views on day 8.",
[
"M 250 × 1.4⁷",
"A 2,640 (2,635)"
]
],
[
"Find the total number of views in the first 8 days.",
[
"M 250 × (1.4⁸ − 1) ÷ (1.4 − 1)",
"A 8,600 (8,598 or 8,599)"
]
],
[
"The owner is paid $0.02 for each view. Find the first day on which the total payment is more than $500.",
[
"M 500 ÷ 0.02 = 25,000 views",
"M 250 × (1.4ⁿ − 1) ÷ 0.4 > 25,000",
"A day 12 (n > 11.04)"
]
]
],
"hint": "Change $500 into a number of views first. Then use the sum formula, not the term formula."
},
{
"area": "Number and finance",
"title": "Compound interest",
"stem": "Aiko invests $15,000 in an account that pays 4.2% interest per year, compounded quarterly.",
"parts": [
[
"Find the value of the investment after 6 years. Give your answer to the nearest dollar.",
[
"M PV = −15000, I = 4.2, PpY = CpY = 4 (or 1 + 0.042 ÷ 4)",
"M N = 24 (or power 4 × 6)",
"A $19,274"
]
],
[
"Find the least number of complete quarters for the investment to be worth more than $20,000.",
[
"M 15000 × 1.0105ⁿ > 20000",
"A n > 27.5",
"A 28 quarters"
]
]
],
"hint": "Quarterly means 4 times per year. In the Finance Solver, the money you pay in is negative."
},
{
"area": "Number and finance",
"title": "Car loan",
"stem": "Ben borrows $28,000 to buy a car. The interest rate is 5.4% per year, compounded monthly. He pays the loan back with equal payments at the end of each month for 5 years.",
"parts": [
[
"Find his monthly payment, correct to 2 decimal places.",
[
"M N = 60, PpY = CpY = 12",
"M PV = 28000, FV = 0, I = 5.4",
"A $533.54"
]
],
[
"Find the total interest that he pays.",
[
"M 60 × monthly payment − 28,000",
"A $4,012 ($4,012.40)"
]
],
[
"Find how much he still owes after 3 years. Give your answer to the nearest 10 dollars.",
[
"M N = 36, find FV (or N = 24, find PV)",
"A $12,110"
]
]
],
"hint": "Use the Finance Solver. The loan is positive and the payments are negative. After 3 years, 24 payments are left."
},
{
"area": "Number and finance",
"title": "Saving every month",
"stem": "Sara saves $300 at the end of every month. The account pays 3.6% interest per year, compounded monthly.",
"parts": [
[
"Find the amount in the account after 8 years. Give your answer to the nearest dollar.",
[
"M N = 96, PpY = CpY = 12",
"M PV = 0, Pmt = −300, I = 3.6",
"A $33,318"
]
],
[
"Find how much of this amount is interest.",
[
"M subtract 96 × 300 = 28,800",
"A $4,518"
]
],
[
"Sara wants $40,000 after 8 years. Find the monthly payment she needs. Give your answer to the nearest dollar.",
[
"M FV = 40000, find Pmt",
"A $360"
]
]
],
"hint": "She starts with nothing, so PV = 0. Interest = what is there − what she paid in."
},
{
"area": "Functions",
"title": "Two taxi companies",
"stem": "Company A charges $3.50 plus $0.90 per km. Company B charges $5.10 plus $0.74 per km.",
"parts": [
[
"Write down the cost of a 12 km trip with Company A.",
[
"A $14.30"
]
],
[
"Find the distance for which the two companies charge the same.",
[
"M 3.5 + 0.9x = 5.1 + 0.74x",
"A 10 km"
]
],
[
"Mei travels 15 km. State which company is cheaper and find how much she saves.",
[
"M A: $17.00 and B: $16.20",
"A Company B, by $0.80"
]
]
],
"hint": "Write one equation for each company. The same price means the two are equal."
},
{
"area": "Functions",
"title": "Perpendicular bisector",
"stem": "Two houses are at A(−2, 5) and B(6, 1). A straight road passes through the midpoint of AB and is perpendicular to AB.",
"parts": [
[
"Find the gradient of AB.",
[
"M (1 − 5) ÷ (6 − (−2))",
"A −1/2"
]
],
[
"Find the equation of the road in the form ax + by + d = 0, where a, b and d are integers.",
[
"A midpoint (2, 3)",
"M gradient 2, so y − 3 = 2(x − 2)",
"A 2x − y − 1 = 0 (or any integer multiple)"
]
],
[
"A shop C is on the road, and its x-coordinate is 5. Find the distance from A to C.",
[
"A C is (5, 9)",
"A √(7² + 4²) = 8.06"
]
]
],
"hint": "Perpendicular gradients multiply to −1. Every point on the road satisfies its equation."
},
{
"area": "Functions",
"title": "Height of a ball",
"stem": "A ball is thrown upward. Its height, h metres, after t seconds is h(t) = −4.9t² + 17.15t + 1.2.",
"parts": [
[
"Write down the height from which the ball is thrown.",
[
"A 1.2 m"
]
],
[
"Find the maximum height, and the time at which it is reached.",
[
"M t = −17.15 ÷ (2 × −4.9) or a graph",
"A t = 1.75 s",
"A 16.2 m"
]
],
[
"Find for how long the ball is more than 10 m above the ground.",
[
"M h(t) = 10",
"A t = 0.625 and t = 2.88",
"A 2.25 s"
]
]
],
"hint": "Draw the graph of h and the line y = 10 on your calculator."
},
{
"area": "Functions",
"title": "Tunnel",
"stem": "The cross-section of a tunnel is a parabola. The tunnel is 40 m wide at ground level and 12 m high at its highest point. The left end is at (0, 0) and the right end is at (40, 0).",
"parts": [
[
"Write down the x-coordinate of the highest point.",
[
"A 20"
]
],
[
"The parabola has equation y = ax(x − 40). Find a.",
[
"M put in (20, 12)",
"M 12 = a × 20 × (−20)",
"A a = −0.03"
]
],
[
"A truck is 8 m wide and 11 m high. It drives through the middle of the tunnel. Determine if it fits.",
[
"M the sides are at x = 16 and x = 24",
"A y = 11.52 at x = 16",
"R 11.52 > 11, so it fits"
]
]
],
"hint": "For (c), the middle of the truck is at x = 20. How high is the tunnel at the sides of the truck?"
},
{
"area": "Functions",
"title": "Cooling soup",
"stem": "A bowl of soup is at 85 °C when it is put in a room. Its temperature after t minutes is T(t) = 21 + k × 0.92ᵗ.",
"parts": [
[
"Find the value of k.",
[
"M 85 = 21 + k",
"A k = 64"
]
],
[
"Find the temperature after 10 minutes.",
[
"A 48.8 °C"
]
],
[
"Find the time it takes for the soup to cool to 40 °C.",
[
"M 21 + 64 × 0.92ᵗ = 40",
"A 14.6 minutes"
]
],
[
"Write down the equation of the horizontal asymptote of the graph of T, and state what it means here.",
[
"A T = 21",
"R 21 °C is the temperature of the room, and the soup gets closer to it"
]
]
],
"hint": "At the start t = 0, and 0.92⁰ = 1."
},
{
"area": "Functions",
"title": "Growing population",
"stem": "The number of birds on an island is modelled by P(t) = a × bᵗ, where t is the number of years after 2020. There were 1,200 birds in 2020 and 2,100 birds in 2025.",
"parts": [
[
"Find the value of a and the value of b.",
[
"A a = 1200",
"M 1200 × b⁵ = 2100",
"A b = 1.12 (1.1184…)"
]
],
[
"Write down the percentage increase per year.",
[
"A 11.8%"
]
],
[
"Find how many years after 2020 the model gives 5,000 birds.",
[
"M 1200 × 1.1184ᵗ = 5000",
"A 12.8 years (12.75…)"
]
]
],
"hint": "2020 is t = 0 and 2025 is t = 5. Keep all the digits of b in your calculator."
},
{
"area": "Functions",
"title": "Ferris wheel",
"stem": "The height of a seat on a Ferris wheel, in metres, is h(t) = 16 − 14 cos(24t°), where t is the time in minutes.",
"parts": [
[
"Write down the minimum height and the maximum height of the seat.",
[
"A 2 m",
"A 30 m"
]
],
[
"Find the time for one full turn.",
[
"M 360 ÷ 24",
"A 15 minutes"
]
],
[
"Find the first time at which the seat is 25 m above the ground.",
[
"M 16 − 14 cos(24t°) = 25",
"A 5.42 minutes"
]
]
],
"hint": "cos is between −1 and 1. Check that your calculator is in degrees."
},
{
"area": "Functions",
"title": "Tides",
"stem": "The depth of water in a harbour, in metres, is d(t) = a sin(bt°) + c, where t is the time in hours after midnight. The maximum depth is 9.4 m at t = 3, and the next minimum depth is 3.0 m at t = 9.",
"parts": [
[
"Find the value of a and the value of c.",
[
"A a = 3.2",
"A c = 6.2"
]
],
[
"Find the value of b.",
[
"M period = 2 × (9 − 3) = 12",
"A b = 30"
]
],
[
"A boat can stay in the harbour only when the depth is at least 5 m. The boat arrives at t = 3. Find how long it can stay.",
[
"M 3.2 sin(30t°) + 6.2 = 5",
"A t = 6.73",
"A 3.73 hours"
]
]
],
"hint": "From a maximum to the next minimum is half of the period."
},
{
"area": "Functions",
"title": "Inverse function",
"stem": "The function f is f(x) = (5x − 3) ÷ 2, for −1 ≤ x ≤ 7.",
"parts": [
[
"Find f(3).",
[
"A 6"
]
],
[
"Find the range of f.",
[
"M f(−1) or f(7)",
"A −4 ≤ f(x) ≤ 16"
]
],
[
"Find f⁻¹(x).",
[
"M x = (5y − 3) ÷ 2",
"A f⁻¹(x) = (2x + 3) ÷ 5"
]
],
[
"Solve f(x) = f⁻¹(x).",
[
"M (5x − 3) ÷ 2 = (2x + 3) ÷ 5 (or f(x) = x)",
"A x = 1"
]
]
],
"hint": "The graph is a straight line, so the ends of the domain give the ends of the range."
},
{
"area": "Functions",
"title": "Stopping distance",
"stem": "The stopping distance of a car, d metres, varies directly with the square of its speed, v km h⁻¹. The stopping distance is 14 m when the speed is 40 km h⁻¹.",
"parts": [
[
"Find a formula for d in terms of v.",
[
"M 14 = k × 40²",
"A d = 0.00875v²"
]
],
[
"Find the stopping distance at 70 km h⁻¹.",
[
"A 42.9 m"
]
],
[
"A driver sees a tree 60 m in front of the car. Find the highest speed at which the car can stop before the tree.",
[
"M 0.00875v² = 60",
"A 82.8 km h⁻¹"
]
]
],
"hint": "“Varies directly with the square of v” means d = kv²."
},
{
"area": "Geometry and trigonometry",
"title": "Diagonal of a box",
"stem": "A box is a cuboid. The base ABCD has AB = 12 cm and BC = 9 cm. The height is 8 cm. The corner G is directly above C.",
"parts": [
[
"Find the length of AC.",
[
"M √(12² + 9²)",
"A 15 cm"
]
],
[
"Find the length of AG.",
[
"M √(15² + 8²)",
"A 17 cm"
]
],
[
"Find the angle between AG and the base ABCD.",
[
"M tan θ = 8 ÷ 15",
"A 28.1°"
]
]
],
"hint": "Draw the right triangle ACG and write the lengths on it."
},
{
"area": "Geometry and trigonometry",
"title": "Square pyramid",
"stem": "A pyramid has a square base ABCD with sides of 10 cm. The top, V, is 12 cm directly above the centre of the base, M.",
"parts": [
[
"Find the length of the edge VA.",
[
"M AM = ½ × √(10² + 10²)",
"A AM = 7.07",
"A VA = 13.9 cm"
]
],
[
"Find the angle between VA and the base.",
[
"M tan θ = 12 ÷ 7.07",
"A 59.5°"
]
],
[
"Find the volume of the pyramid.",
[
"A 400 cm³"
]
]
],
"hint": "M is the middle of the diagonal AC. Use the right triangle VMA."
},
{
"area": "Geometry and trigonometry",
"title": "Triangular park",
"stem": "A park is a triangle ABC with AB = 120 m, AC = 95 m and angle BAC = 74°.",
"parts": [
[
"Find the length of BC.",
[
"M cosine rule",
"M BC² = 120² + 95² − 2 × 120 × 95 × cos 74°",
"A 131 m (130.9…)"
]
],
[
"Find the area of the park.",
[
"M ½ × 120 × 95 × sin 74°",
"A 5,480 m² (5,479.2…)"
]
],
[
"Grass costs $3.20 per square metre. Find the cost of covering 60% of the park with grass. Give your answer to the nearest 100 dollars.",
[
"M 0.6 × area × 3.20",
"A $10,500"
]
]
],
"hint": "You know two sides and the angle between them. That gives both BC and the area."
},
{
"area": "Geometry and trigonometry",
"title": "Height of a tower",
"stem": "From a point A on flat ground, the angle of elevation of the top, T, of a tower is 28°. From a point B, 50 m closer to the tower, the angle of elevation is 41°. F is the bottom of the tower.<svg viewBox=\"0 0 420 190\" style=\"max-width:420px\" role=\"img\" aria-label=\"Diagram for this question\"><g fill=\"none\" stroke=\"#14161f\" stroke-width=\"2\"><path d=\"M20 160H400M20 160L370 20M190 160L370 20M370 20V160M358 160v-12h12\"/><text x=\"20\" y=\"182\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">A</text><text x=\"190\" y=\"182\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">B</text><text x=\"370\" y=\"182\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">F</text><text x=\"388\" y=\"20\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">T</text><text x=\"98\" y=\"155\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">28°</text><text x=\"242\" y=\"155\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">41°</text><text x=\"105\" y=\"182\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">50 m</text></g></svg>",
"parts": [
[
"Write down the angle ATB.",
[
"A 13°"
]
],
[
"Find the length of BT.",
[
"M sine rule in triangle ABT",
"M BT ÷ sin 28° = 50 ÷ sin 13°",
"A 104 m (104.3…)"
]
],
[
"Find the height of the tower.",
[
"M height = BT × sin 41°",
"A 68.5 m"
]
]
],
"hint": "Angle ABT is 180° − 41°. The angles of triangle ABT add up to 180°."
},
{
"area": "Geometry and trigonometry",
"title": "Bearings",
"stem": "A ship sails 18 km from port P on a bearing of 065° to Q. It then sails 25 km on a bearing of 140° to R. (The diagram is not to scale.)<svg viewBox=\"0 0 420 250\" style=\"max-width:420px\" role=\"img\" aria-label=\"Diagram for this question\"><g fill=\"none\" stroke=\"#14161f\" stroke-width=\"2\"><path d=\"M60 170L215 98L354 235Z\"/><path d=\"M60 170V60M215 98V15\" stroke-dasharray=\"5 5\"/><text x=\"48\" y=\"188\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">P</text><text x=\"215\" y=\"120\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">Q</text><text x=\"372\" y=\"240\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">R</text><text x=\"60\" y=\"52\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">N</text><text x=\"230\" y=\"20\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">N</text><text x=\"122\" y=\"112\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">18 km</text><text x=\"312\" y=\"160\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">25 km</text><text x=\"86\" y=\"146\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">065°</text></g></svg>",
"parts": [
[
"Show that angle PQR = 105°.",
[
"M the bearing of P from Q is 065° + 180° = 245°",
"A 245° − 140° = 105°"
]
],
[
"Find the distance PR.",
[
"M cosine rule",
"M PR² = 18² + 25² − 2 × 18 × 25 × cos 105°",
"A 34.4 km"
]
],
[
"Find the bearing of R from P.",
[
"M sin(QPR) ÷ 25 = sin 105° ÷ PR",
"A angle QPR = 44.6°",
"A 110°"
]
]
],
"hint": "Draw a north line at each point. For (c), add angle QPR to 65°."
},
{
"area": "Geometry and trigonometry",
"title": "Finding an angle from three sides",
"stem": "A triangular piece of glass has sides of 7 cm, 10 cm and 12 cm.",
"parts": [
[
"Find the size of the largest angle.",
[
"M the largest angle is opposite the 12 cm side",
"M cos θ = (7² + 10² − 12²) ÷ (2 × 7 × 10)",
"A 88.0°"
]
],
[
"Find the area of the glass.",
[
"M ½ × 7 × 10 × sin 88.0°",
"A 35.0 cm²"
]
],
[
"Glass has a mass of 2.5 g per cm² for this thickness. Find the mass of 40 pieces, in kilograms.",
[
"M 35.0 × 2.5 × 40 ÷ 1000",
"A 3.50 kg"
]
]
],
"hint": "The largest angle is always opposite the longest side."
},
{
"area": "Geometry and trigonometry",
"title": "Garden sector",
"stem": "A garden is a sector of a circle with centre O, radius 8 m and angle 135°. (The diagram is not to scale.)<svg viewBox=\"0 0 300 210\" style=\"max-width:300px\" role=\"img\" aria-label=\"Diagram for this question\"><g fill=\"none\" stroke=\"#14161f\" stroke-width=\"2\"><path d=\"M150 180L252 78A144 144 0 0 0 48 78Z\" fill=\"#e4f0e4\"/><path d=\"M112 142A54 54 0 0 1 188 142\"/><text x=\"150\" y=\"202\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">O</text><text x=\"150\" y=\"116\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">135°</text><text x=\"222\" y=\"148\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">8 m</text></g></svg>",
"parts": [
[
"Find the perimeter of the garden.",
[
"M arc = 135 ÷ 360 × 2 × π × 8",
"A arc = 18.8 m (18.849…)",
"A 34.8 m"
]
],
[
"Find the area of the garden.",
[
"M 135 ÷ 360 × π × 8²",
"A 75.4 m²"
]
],
[
"A smaller sector with centre O and radius 3 m is used for a pond. Find the area that is left.",
[
"M subtract 135 ÷ 360 × π × 3²",
"A 64.8 m²"
]
]
],
"hint": "The perimeter is the arc and two radii."
},
{
"area": "Geometry and trigonometry",
"title": "Voronoi diagram: three schools",
"stem": "Three schools are at A(1, 2), B(9, 2) and C(5, 10). One unit is 1 km. The diagram shows the Voronoi diagram of the schools. The edges meet at V.<svg viewBox=\"0 0 330 290\" style=\"max-width:330px\" role=\"img\" aria-label=\"Diagram for this question\"><g fill=\"none\" stroke=\"#14161f\" stroke-width=\"2\"><path d=\"M30 260H310M30 260V20\"/><circle cx=\"56\" cy=\"216\" r=\"4\" fill=\"#14161f\"/><text x=\"42\" y=\"221\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">A</text><circle cx=\"264\" cy=\"216\" r=\"4\" fill=\"#14161f\"/><text x=\"280\" y=\"221\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">B</text><circle cx=\"160\" cy=\"40\" r=\"4\" fill=\"#14161f\"/><text x=\"176\" y=\"45\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">C</text><path d=\"M160 260V150M160 150L30 95M160 150L300 91\" stroke=\"#2446c8\"/><text x=\"172\" y=\"170\" text-anchor=\"start\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">V</text><text x=\"322\" y=\"265\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">x</text><text x=\"20\" y=\"20\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">y</text></g></svg>",
"parts": [
[
"Write down the equation of the edge between the cells of A and B.",
[
"A x = 5"
]
],
[
"Find the equation of the edge between the cells of A and C.",
[
"A midpoint (3, 6)",
"M gradient of AC = 2, so use −1/2",
"A y = −½x + 7.5"
]
],
[
"Find the coordinates of V.",
[
"A (5, 5)"
]
],
[
"A new school will be built as far as possible from the nearest school. Find its distance from the nearest school.",
[
"M distance from V to A: √(4² + 3²)",
"A 5 km"
]
]
],
"hint": "An edge is part of a perpendicular bisector. V is on both lines."
},
{
"area": "Geometry and trigonometry",
"title": "Voronoi diagram: rainfall",
"stem": "Three weather stations are at A(2, 2), B(10, 4) and C(5, 9). On Monday they measured 14 mm (A), 22 mm (B) and 17 mm (C) of rain. The rain at any other place is estimated with the nearest station.",
"parts": [
[
"Estimate the rain at D(7, 5). Show your working.",
[
"M find distances from D to at least two stations",
"A DB = 3.16 (and DA = 5.83, DC = 4.47)",
"A 22 mm"
]
],
[
"Find the equation of the perpendicular bisector of BC.",
[
"A midpoint (7.5, 6.5)",
"M gradient of BC = −1, so use 1",
"A y = x − 1"
]
],
[
"The point E(9, 8.2) is in the cell of B or the cell of C. Estimate the rain at E, and give a reason.",
[
"R at x = 9 the edge is at y = 8, and 8.2 is above it (or EB = 4.32 and EC = 4.08)",
"A 17 mm"
]
]
],
"hint": "Use the value of the closest station only. Do not take a mean."
},
{
"area": "Geometry and trigonometry",
"title": "Grain silo",
"stem": "A silo is a cylinder with a hemisphere on top. The radius of both is 2.5 m, and the height of the cylinder is 6 m.",
"parts": [
[
"Find the volume of the silo.",
[
"M cylinder: π × 2.5² × 6 (= 117.8)",
"M hemisphere: ½ × 4/3 × π × 2.5³ (= 32.7)",
"A 151 m³ (150.5…)"
]
],
[
"The silo is 80% full of grain. One cubic metre of grain has a mass of 750 kg. Find the mass of the grain.",
[
"M 0.8 × 150.5 × 750",
"A 90,300 kg"
]
],
[
"The outside of the silo, but not the floor, is painted. Find the painted area.",
[
"M 2 × π × 2.5 × 6 + 2 × π × 2.5²",
"A 134 m² (133.5…)"
]
]
],
"hint": "A hemisphere is half of a sphere. The circle between the two shapes is not outside."
},
{
"area": "Geometry and trigonometry",
"title": "Cone and cylinder",
"stem": "A paper cone has a base radius of 6 cm and a slant height of 11 cm.",
"parts": [
[
"Find the vertical height of the cone.",
[
"M √(11² − 6²)",
"A 9.22 cm"
]
],
[
"Find the volume of the cone.",
[
"M 1/3 × π × 6² × 9.22",
"A 348 cm³"
]
],
[
"The cone is full of water. All the water is poured into an empty cylinder with radius 5 cm. Find the depth of the water in the cylinder.",
[
"M π × 5² × h = 348",
"A 4.43 cm"
]
]
],
"hint": "The slant height is the hypotenuse. The volume of water stays the same."
},
{
"area": "Geometry and trigonometry",
"title": "Angles of depression",
"stem": "A drone is 90 m above the sea. It sees two boats in the same direction. The angles of depression of the boats are 32° and 19°.",
"parts": [
[
"Find the horizontal distance from the drone to the nearer boat.",
[
"M tan 32° = 90 ÷ d",
"A 144 m"
]
],
[
"Find the distance between the boats.",
[
"M 90 ÷ tan 19° (= 261.4)",
"A 117 m"
]
],
[
"The far boat moves toward the near boat at 4 m s⁻¹. The near boat does not move. Find the time until they meet.",
[
"M 117 ÷ 4",
"A 29.3 s"
]
]
],
"hint": "The angle of depression is measured down from a horizontal line. The larger angle is the nearer boat."
},
{
"area": "Statistics and probability",
"title": "Running times",
"stem": "The times, in minutes, of 8 runners are: 21, 24, 24, 27, 30, 33, 35, 46.",
"parts": [
[
"Find the mean time.",
[
"A 30 minutes"
]
],
[
"Find the median and the interquartile range.",
[
"A median = 28.5",
"A Q₁ = 24 and Q₃ = 34",
"A IQR = 10"
]
],
[
"Determine if 46 is an outlier.",
[
"M 34 + 1.5 × 10 = 49",
"R 46 < 49, so it is not an outlier"
]
]
],
"hint": "Put the data in one list and use One-Variable Statistics."
},
{
"area": "Statistics and probability",
"title": "Grouped data",
"stem": "The table shows the time, t minutes, that 50 students take to travel to school.<table><tr><th>Time</th><td>0 ≤ t < 10</td><td>10 ≤ t < 20</td><td>20 ≤ t < 30</td><td>30 ≤ t < 40</td><td>40 ≤ t < 50</td></tr><tr><th>Students</th><td>5</td><td>12</td><td>18</td><td>10</td><td>5</td></tr></table>",
"parts": [
[
"Write down the modal class.",
[
"A 20 ≤ t < 30"
]
],
[
"Estimate the mean and the standard deviation.",
[
"M use the middle values 5, 15, 25, 35, 45",
"A mean = 24.6 minutes",
"A standard deviation = 11.1 minutes"
]
],
[
"There are 400 students in the school. Estimate how many take 30 minutes or more.",
[
"M 15 ÷ 50 × 400",
"A 120"
]
]
],
"hint": "On your calculator, use the middle values as data and the number of students as the frequency list."
},
{
"area": "Statistics and probability",
"title": "Box plot",
"stem": "The box plot shows the battery life, in hours, of 120 phones. The minimum is 12, Q₁ is 20, the median is 26, Q₃ is 34 and the maximum is 58.<svg viewBox=\"0 0 420 110\" style=\"max-width:420px\" role=\"img\" aria-label=\"Diagram for this question\"><g fill=\"none\" stroke=\"#14161f\" stroke-width=\"2\"><path d=\"M20 70H400\"/><path d=\"M20 70v6\"/><text x=\"20\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">10</text><path d=\"M94 70v6\"/><text x=\"94\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">20</text><path d=\"M168 70v6\"/><text x=\"168\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">30</text><path d=\"M242 70v6\"/><text x=\"242\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">40</text><path d=\"M316 70v6\"/><text x=\"316\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">50</text><path d=\"M390 70v6\"/><text x=\"390\" y=\"96\" text-anchor=\"middle\" fill=\"#14161f\" stroke=\"none\" font-size=\"17\">60</text><rect x=\"94\" y=\"20\" width=\"104\" height=\"32\"/><path d=\"M138 20v32M35 36H94M198 36H375M35 28v16M375 28v16\"/></g></svg>",
"parts": [
[
"Find the interquartile range.",
[
"A 14 hours"
]
],
[
"Show that the maximum value is an outlier.",
[
"M 34 + 1.5 × 14 = 55",
"R 58 > 55, so it is an outlier"
]
],
[
"Find how many phones have a battery life of more than 34 hours.",
[
"M 25% of 120",
"A 30"
]
],
[
"One phone is chosen at random. Write down the probability that its battery life is between 20 and 26 hours.",
[
"A 0.25"
]
]
],
"hint": "Each of the four parts of a box plot has 25% of the data."
},
{
"area": "Statistics and probability",
"title": "Study time and score",
"stem": "The table shows the hours of study, x, and the test scores, y, of six students.<table><tr><th>x</th><td>2</td><td>4</td><td>5</td><td>7</td><td>8</td><td>10</td></tr><tr><th>y</th><td>51</td><td>58</td><td>60</td><td>69</td><td>70</td><td>81</td></tr></table>",
"parts": [
[
"Write down the value of r, and describe the correlation.",
[
"A r = 0.992",
"A strong and positive"
]
],
[
"Find the equation of the regression line of y on x.",
[
"A gradient 3.64",
"A y = 3.64x + 43.0"
]
],
[
"Estimate the score of a student who studies for 6 hours.",
[
"M put x = 6 into the equation",
"A 64.8"
]
],
[
"Explain why the line should not be used for a student who studies for 20 hours.",
[
"R 20 is outside the range of the data (extrapolation)"
]
]
],
"hint": "Menu → Statistics → Stat Calculations → Linear Regression (mx+b)."
},
{
"area": "Statistics and probability",
"title": "Hot drinks",
"stem": "A café records the temperature, x °C, and the number of hot drinks sold, y, on 30 days. The temperatures are from 5 °C to 28 °C. The regression line of y on x is y = −1.8x + 64.",
"parts": [
[
"Interpret the value −1.8 in this context.",
[
"A for each extra 1 °C, about 1.8 fewer hot drinks are sold"
]
],
[
"Estimate the number of hot drinks sold on a day when it is 20 °C.",
[
"M −1.8 × 20 + 64",
"A 28"
]
],
[
"The mean temperature is 16 °C. Find the mean number of hot drinks sold per day.",
[
"M the line passes through (mean of x, mean of y)",
"A 35.2"
]
],
[
"The manager uses this line to estimate the temperature on a day when 40 drinks were sold. State why this is not reliable.",
[
"R a line of y on x should be used only to predict y from x"
]
]
],
"hint": "“Interpret” means use the words of the story and the units."
},
{
"area": "Statistics and probability",
"title": "Two judges",
"stem": "Two judges give scores to six dancers.<table><tr><th>Dancer</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td></tr><tr><th>Judge 1</th><td>8.1</td><td>7.4</td><td>9.0</td><td>6.5</td><td>7.9</td><td>8.6</td></tr><tr><th>Judge 2</th><td>7.5</td><td>7.0</td><td>8.8</td><td>6.9</td><td>8.0</td><td>8.4</td></tr></table>",
"parts": [
[
"Give the ranks of the dancers for each judge. Use 1 for the highest score.",
[
"A Judge 1: A3, B5, C1, D6, E4, F2",
"A Judge 2: A4, B5, C1, D6, E3, F2"
]
],
[
"Find Spearman’s rank correlation coefficient.",
[
"M Pearson’s r of the two lists of ranks",
"A 0.943"
]
],
[
"Interpret this value.",
[
"A the two judges agree strongly on the order of the dancers"
]
],
[
"Judge 2 changes the score of dancer C from 8.8 to 9.6. State what happens to the coefficient, and give a reason.",
[
"A it does not change",
"R dancer C still has rank 1"
]
]
],
"hint": "Put the ranks, not the scores, into the calculator."
},
{
"area": "Statistics and probability",
"title": "Venn diagram",
"stem": "In a group of 80 students, 45 study Spanish, 38 study Music and 9 study neither.",
"parts": [
[
"Find how many students study both.",
[
"M 45 + 38 − (80 − 9)",
"A 12"
]
],
[
"One student is chosen at random. Find the probability that the student studies Spanish but not Music.",
[
"M 45 − 12 = 33",
"A 33/80 (0.413)"
]
],
[
"A student who studies Spanish is chosen. Find the probability that the student also studies Music.",
[
"M 12 ÷ 45",
"A 4/15 (0.267)"
]
],
[
"Determine if studying Spanish and studying Music are independent.",
[
"M P(S) × P(M) = 45/80 × 38/80 = 0.267, and P(S and M) = 12/80 = 0.15",
"R they are not equal, so not independent"
]
]
],
"hint": "Draw a Venn diagram and fill in the middle first."
},
{
"area": "Statistics and probability",
"title": "Tree diagram",
"stem": "The probability that it rains on a school day is 0.35. If it rains, the probability that Leo is late is 0.4. If it does not rain, the probability that he is late is 0.12.",
"parts": [
[
"Find the probability that Leo is late on a school day.",
[
"M 0.35 × 0.4 (= 0.14)",
"M + 0.65 × 0.12 (= 0.078)",
"A 0.218"
]
],
[
"Leo is late today. Find the probability that it is raining.",
[
"M 0.14 ÷ 0.218",
"A 0.642"
]
],
[
"There are 180 school days in a year. Find the expected number of days on which he is late.",
[
"A 39.2"
]
]
],
"hint": "Draw the tree. For (b), “Leo is late” is the condition, so it goes on the bottom."
},
{
"area": "Statistics and probability",
"title": "Without replacement",
"stem": "A box has 7 dark chocolates and 5 milk chocolates. Ana takes two chocolates at random and eats them.",
"parts": [
[
"Find the probability that both are dark.",
[
"M 7/12 × 6/11",
"A 7/22 (0.318)"
]
],
[
"Find the probability that she takes one of each type.",
[
"M 7/12 × 5/11 + 5/12 × 7/11",
"A 35/66 (0.530)"
]
],
[
"Find the probability that at least one is milk.",
[
"M 1 − 7/22",
"A 15/22 (0.682)"
]
]
],
"hint": "After the first one, there are only 11 chocolates. “At least one” is 1 − “none”."
},
{
"area": "Statistics and probability",
"title": "Two-way table",
"stem": "The table shows how 150 students travel to school.<table><tr><th></th><td>Bus</td><td>Car</td><td>Walk</td></tr><tr><th>Grade 11</th><td>34</td><td>26</td><td>20</td></tr><tr><th>Grade 12</th><td>28</td><td>30</td><td>12</td></tr></table>",
"parts": [
[
"One student is chosen at random. Find the probability that the student is in Grade 12.",
[
"A 70/150 (0.467)"
]
],
[
"A Grade 11 student is chosen at random. Find the probability that the student walks.",
[
"M the total for Grade 11 is 80",
"A 20/80 = 0.25"
]
],
[
"Two different students are chosen at random from the 150. Find the probability that both walk.",
[
"M 32/150",
"M × 31/149",
"A 0.0444"
]
]
],
"hint": "Add the totals to the table first."
},
{
"area": "Statistics and probability",
"title": "Discrete random variable",
"stem": "The table shows the probability distribution of X.<table><tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>P(X = x)</th><td>0.1</td><td>0.3</td><td>k</td><td>2k</td></tr></table>",
"parts": [
[
"Find the value of k.",
[
"M 0.1 + 0.3 + k + 2k = 1",
"A k = 0.2"
]
],
[
"Find E(X).",
[
"M 0 × 0.1 + 1 × 0.3 + 2 × 0.2 + 3 × 0.4",
"A 1.9"
]
],
[
"Find P(X ≥ 2 | X ≥ 1).",
[
"M 0.6 ÷ 0.9",
"A 2/3 (0.667)"
]
]
],
"hint": "All the probabilities add up to 1."
},
{
"area": "Statistics and probability",
"title": "A game at the school fair",
"stem": "A player spins a wheel. The player wins $8 with probability 1/5 and $3 with probability 3/10. Otherwise the player wins nothing. It costs $3 to play.",
"parts": [
[
"Find the expected amount that a player wins in one game, before paying the $3.",
[
"M 8 × 1/5 + 3 × 3/10",
"A $2.50"
]
],
[
"The game is played 200 times. Find the expected profit for the school.",
[
"M (3 − 2.50) × 200",
"A $100"
]
],
[
"The $8 prize is changed to $w so that the game is fair. Find w.",
[
"M w × 1/5 + 0.9 = 3",
"A w = 10.5"
]
]
],
"hint": "Fair means: expected win = cost."
},
{
"area": "Statistics and probability",
"title": "Seeds",
"stem": "A company says that 85% of its seeds grow. A gardener plants 20 seeds. Let X be the number of seeds that grow.",
"parts": [
[
"Find P(X = 18).",
[
"M X ~ B(20, 0.85)",
"A 0.229"
]
],
[
"Find the probability that at least 16 seeds grow.",
[
"M binomCdf(20, 0.85, 16, 20)",
"A 0.830"
]
],
[
"Find the mean and the variance of X.",
[
"A mean = 17",
"A variance = 2.55"
]
]
],
"hint": "“At least 16” means 16, 17, 18, 19 or 20."
},
{
"area": "Statistics and probability",
"title": "t-test: plant heights",
"stem": "Plants in group A get a new fertilizer. Plants in group B do not. The heights, in cm, are:<table><tr><th>A</th><td>14.2</td><td>15.1</td><td>13.8</td><td>16.0</td><td>15.4</td><td>14.9</td></tr><tr><th>B</th><td>13.1</td><td>14.0</td><td>13.6</td><td>14.4</td><td>12.9</td><td>13.8</td></tr></table>A t-test at the 5% significance level is used to test if the mean height of group A is greater. Assume that the two populations are normal with equal variances.",
"parts": [
[
"Write down the null hypothesis and the alternative hypothesis.",
[
"A H₀: μ₁ = μ₂",
"A H₁: μ₁ > μ₂ (group 1 is A)"
]
],
[
"Find the p-value.",
[
"M 2-sample t-test, pooled, one-tailed",
"A 0.00495"
]
],
[
"State the conclusion of the test, and give a reason.",
[
"R 0.00495 < 0.05",
"A reject H₀: the mean height of group A is greater"
]
]
],
"hint": "“Is greater” means a one-tailed test. Choose Pooled: Yes."
},
{
"area": "Statistics and probability",
"title": "Bags of rice",
"stem": "The mass of a bag of rice is normally distributed with mean 1.02 kg and standard deviation 0.015 kg.",
"parts": [
[
"Find the probability that a bag has a mass of less than 1 kg.",
[
"M normCdf(−9E99, 1, 1.02, 0.015)",
"A 0.0912"
]
],
[
"A shop buys 500 bags. Find the expected number of bags with a mass of less than 1 kg.",
[
"M 500 × the answer to (a)",
"A 45.6"
]
],
[
"The heaviest 5% of bags have a mass of more than w kg. Find w.",
[
"M invNorm(0.95, 1.02, 0.015)",
"A 1.045 (accept 1.04)"
]
]
],
"hint": "The heaviest 5% are on the right, so 95% is on the left of w."
},
{
"area": "Statistics and probability",
"title": "Exam marks",
"stem": "The marks in an exam are normally distributed with mean 62 and standard deviation 11.",
"parts": [
[
"Find the probability that a student has a mark between 50 and 75.",
[
"M normCdf(50, 75, 62, 11)",
"A 0.744"
]
],
[
"The top 10% of students get a grade 7. Find the lowest mark for a grade 7.",
[
"M invNorm(0.9, 62, 11)",
"A 76.1 (accept 77)"
]
],
[
"A student has more than 50 marks. Find the probability that this student has more than 75 marks.",
[
"M P(X > 75) ÷ P(X > 50)",
"A 0.1186 ÷ 0.8623",
"A 0.138"
]
]
],
"hint": "(c) is a conditional probability. A mark above 75 is also above 50."
},
{
"area": "Statistics and probability",
"title": "χ² test for independence",
"stem": "100 students were asked for their favourite drink.<table><tr><th></th><td>Tea</td><td>Juice</td><td>Water</td></tr><tr><th>Grade 10</th><td>24</td><td>18</td><td>8</td></tr><tr><th>Grade 12</th><td>16</td><td>22</td><td>12</td></tr></table>A χ² test at the 5% significance level is used to test if the favourite drink depends on the grade.",
"parts": [
[
"Write down the null hypothesis.",
[
"A favourite drink and grade are independent"
]
],
[
"Write down the number of degrees of freedom.",
[
"A 2"
]
],
[
"Show that the expected number of Grade 10 students who choose tea is 20.",
[
"M 50 × 40 ÷ 100",
"A = 20"
]
],
[
"Find the p-value.",
[
"A 0.247 (χ² = 2.8)"
]
],
[
"State the conclusion, and give a reason.",
[
"R 0.247 > 0.05",
"A do not reject H₀: there is not enough evidence that the drink depends on the grade"
]
]
],
"hint": "Put the 2 × 3 table into a matrix and use the χ² 2-way test."
},
{
"area": "Statistics and probability",
"title": "Is the dice fair?",
"stem": "A dice is rolled 120 times.<table><tr><th>Number</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr><tr><th>Frequency</th><td>15</td><td>23</td><td>18</td><td>26</td><td>14</td><td>24</td></tr></table>A χ² goodness of fit test at the 5% significance level is used to test if the dice is fair.",
"parts": [
[
"Write down the expected frequency of each number.",
[
"A 20"
]
],
[
"Write down the number of degrees of freedom.",
[
"A 5"
]
],
[
"Find the p-value.",
[
"M χ² GOF test (χ² = 6.3)",
"A 0.278"
]
],
[
"State the conclusion, and give a reason.",
[
"R 0.278 > 0.05",
"A do not reject H₀: there is not enough evidence that the dice is unfair"
]
]
],
"hint": "Degrees of freedom = number of groups − 1."
},
{
"area": "Calculus",
"title": "Maximum and minimum points",
"stem": "The function f is f(x) = 2x³ − 9x² + 12x + 1.",
"parts": [
[
"Find f′(x).",
[
"M at least one term correct",
"A 6x² − 18x + 12"
]
],
[
"Find the coordinates of the local maximum and the local minimum.",
[
"M f′(x) = 0",
"A x = 1 and x = 2",
"A maximum (1, 6)",
"A minimum (2, 5)"
]
],
[
"Write down the interval in which f is decreasing.",
[
"A 1 < x < 2"
]
]
],
"hint": "At a maximum or minimum, the gradient is 0. Check with the graph."
},
{
"area": "Calculus",
"title": "Tangent and normal",
"stem": "The curve C has equation y = x³ − 4x + 1. The point P is on C, and its x-coordinate is 2.",
"parts": [
[
"Find the gradient of C at P.",
[
"M dy/dx = 3x² − 4",
"A 8"
]
],
[
"Find the equation of the tangent to C at P.",
[
"A P is (2, 1)",
"A y = 8x − 15"
]
],
[
"Find the equation of the normal to C at P, in the form ax + by + d = 0, where a, b and d are integers.",
[
"M gradient −1/8",
"A x + 8y − 10 = 0 (or any integer multiple)"
]
]
],
"hint": "You need one point and one gradient. The normal is perpendicular to the tangent."
},
{
"area": "Calculus",
"title": "Negative powers",
"stem": "The function f is f(x) = x + 4/x², for x > 0.",
"parts": [
[
"Find f′(x).",
[
"M write 4/x² as 4x⁻²",
"A 1 …",
"A … − 8x⁻³ (or − 8/x³)"
]
],
[
"Find the gradient of the graph at x = 1.",
[
"A −7"
]
],
[
"Find the coordinates of the local minimum.",
[
"M 1 − 8/x³ = 0",
"A x = 2",
"A y = 3"
]
]
],
"hint": "Bring the power down: −2 × 4 = −8, and the new power is −3."
},
{
"area": "Calculus",
"title": "Finding the coefficients",
"stem": "The curve y = ax² + bx passes through the point (1, 5). The gradient of the curve at this point is 7.",
"parts": [
[
"Write down dy/dx in terms of a and b.",
[
"A 2ax + b"
]
],
[
"Find the value of a and the value of b.",
[
"A a + b = 5",
"A 2a + b = 7",
"A a = 2",
"A b = 3"
]
],
[
"Find the x-coordinate of the point where the gradient is 19.",
[
"M 4x + 3 = 19",
"A x = 4"
]
]
],
"hint": "The point gives one equation. The gradient gives the other one."
},
{
"area": "Calculus",
"title": "Open box",
"stem": "A sheet of card is 30 cm by 20 cm. A square with sides of x cm is cut from each corner. The sides are then folded up to make an open box.",
"parts": [
[
"Write down an expression for the volume, V, in terms of x.",
[
"A length 30 − 2x and width 20 − 2x",
"A V = x(30 − 2x)(20 − 2x)"
]
],
[
"State the possible values of x.",
[
"A 0 < x < 10"
]
],
[
"Find the value of x that gives the largest volume, and find this volume.",
[
"M dV/dx = 0, or the maximum on a graph",
"A x = 3.92 cm",
"A 1,060 cm³ (1,056…)"
]
]
],
"hint": "The square is cut from both ends, so take away 2x."
},
{
"area": "Calculus",
"title": "Drinks can",
"stem": "A closed can is a cylinder with radius r cm and height h cm. Its volume is 500 cm³.",
"parts": [
[
"Write h in terms of r.",
[
"A h = 500/(πr²)"
]
],
[
"Show that the total surface area is A = 2πr² + 1000/r.",
[
"M A = 2πr² + 2πrh",
"A 2πr × 500/(πr²) = 1000/r"
]
],
[
"Find dA/dr.",
[
"A 4πr",
"A − 1000/r²"
]
],
[
"Find the value of r that gives the smallest surface area.",
[
"M dA/dr = 0",
"A r = 4.30 cm"
]
]
],
"hint": "Volume of a cylinder = πr²h. Write 1000/r as 1000r⁻¹."
},
{
"area": "Calculus",
"title": "Profit from its rate of change",
"stem": "A shop sells x bags per month. The rate of change of the profit, P dollars, is dP/dx = 120 − 0.6x. The profit is $3,000 when the shop sells 50 bags.",
"parts": [
[
"Find the number of bags that gives the maximum profit.",
[
"M 120 − 0.6x = 0",
"A 200"
]
],
[
"Find P in terms of x.",
[
"M integrate",
"A 120x − 0.3x² + C",
"M 3000 = 120 × 50 − 0.3 × 50² + C",
"A P = 120x − 0.3x² − 2250"
]
],
[
"Find the maximum profit.",
[
"A $9,750"
]
]
],
"hint": "Integrate dP/dx and do not forget + C. The $3,000 gives you C."
},
{
"area": "Calculus",
"title": "Area under a curve",
"stem": "The curve y = −x² + 6x − 5 and the x-axis are the edges of a garden on a plan. One unit on the plan is 10 m.",
"parts": [
[
"Find the x-intercepts of the curve.",
[
"A x = 1",
"A x = 5"
]
],
[
"Write down an integral for the area of the garden on the plan, and find its value.",
[
"M ∫ (−x² + 6x − 5) dx",
"A from 1 to 5",
"A 10.7 (32/3)"
]
],
[
"Find the real area of the garden.",
[
"M multiply by 10²",
"A 1,070 m² (1,066…)"
]
]
],
"hint": "One square on the plan is 10 m by 10 m."
},
{
"area": "Calculus",
"title": "River and the trapezoid rule",
"stem": "A river is 12 m wide. The table shows its depth, y metres, at x metres from one side.<table><tr><th>x</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td>10</td><td>12</td></tr><tr><th>y</th><td>0</td><td>1.8</td><td>3.1</td><td>3.6</td><td>2.9</td><td>1.5</td><td>0</td></tr></table>",
"parts": [
[
"Use the trapezoid rule with all the values to estimate the area of the cross-section of the river.",
[
"A h = 2",
"M 2/2 × (0 + 0 + 2 × (1.8 + 3.1 + 3.6 + 2.9 + 1.5))",
"A 25.8 m²"
]
],
[
"The water flows at 0.8 m s⁻¹. Estimate the volume of water that passes in one minute.",
[
"M 25.8 × 0.8 × 60",
"A 1,240 m³ (1,238…)"
]
],
[
"The river bed is a smooth curve, and the depth graph is concave down everywhere. State if your answer to (a) is too large or too small, and give a reason.",
[
"A too small",
"R the straight lines are below the curve"
]
]
],
"hint": "The first and last values are used once. The others are used twice."
},
{
"area": "Calculus",
"title": "Trapezoid rule and the exact area",
"stem": "Consider the area under y = x² + 2 from x = 0 to x = 4.",
"parts": [
[
"Use the trapezoid rule with 4 intervals to estimate the area.",
[
"A values 2, 3, 6, 11, 18",
"M ½ × (2 + 18 + 2 × (3 + 6 + 11))",
"A 30"
]
],
[
"Find the exact area.",
[
"M ∫ (x² + 2) dx from 0 to 4",
"A 88/3 (29.3)"
]
],
[
"Find the percentage error of the estimate.",
[
"M (30 − 29.33…) ÷ 29.33… × 100",
"A 2.27%"
]
]
],
"hint": "4 intervals need 5 values of y. Keep the exact fraction for (c)."
},
{
"area": "Calculus",
"title": "Depth of water in a tank",
"stem": "The depth of water in a tank, h metres, after t hours is h(t) = 0.1t³ − 1.2t² + 3.6t + 5, for 0 ≤ t ≤ 8.",
"parts": [
[
"Find h′(t).",
[
"M at least one term correct",
"A 0.3t² − 2.4t + 3.6"
]
],
[
"Find the rate of change of the depth at t = 1, and say what it means.",
[
"A 1.5 metres per hour",
"A the depth is increasing at that time"
]
],
[
"Find the times between which the depth is decreasing.",
[
"M h′(t) = 0",
"A t = 2 and t = 6 (decreasing for 2 < t < 6)"
]
],
[
"Find the depth at t = 2.",
[
"A 8.2 m"
]
]
],
"hint": "Decreasing means h′(t) < 0. Look at the graph to choose the correct part."
}
];
