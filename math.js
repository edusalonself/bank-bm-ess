// Math AI SL: 100 self-written questions in the style of Paper 1. The first option is the correct one.
Object.assign(DATA,{
"math1": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Rounding, error and standard form",
"goal": "Read the key points, then answer the questions.",
"key": [
"3 significant figures: start counting at the first digit that is not 0. In the exam, give answers to 3 s.f. unless the question says something else.",
"Standard form: a × 10ᵏ, where a is at least 1 and less than 10.",
"Percentage error = |approximate − exact| ÷ exact × 100",
"A length of 7.4 cm (1 d.p.) can be from 7.35 up to 7.45."
],
"quiz": [
[
"Write 0.004738 to 3 significant figures.",
[
"0.00474",
"0.005",
"0.0047",
"0.474"
],
"The first digit that counts is 4. So 4, 7, 3, and the next digit 8 rounds up."
],
[
"Write 48,300 in standard form.",
[
"4.83 × 10⁴",
"48.3 × 10³",
"4.83 × 10³",
"4.83 × 10⁻⁴"
],
"The first number must be between 1 and 10. The point moves 4 places."
],
[
"The exact length is 8.0 m. A student measures 8.4 m. What is the percentage error?",
[
"5%",
"4.76%",
"0.4%",
"105%"
],
"0.4 ÷ 8.0 × 100 = 5%. Divide by the exact value."
],
[
"A length is 6.2 cm, correct to 1 decimal place. What is its lower bound?",
[
"6.15 cm",
"6.1 cm",
"6.19 cm",
"6.25 cm"
],
"Half of 0.1 is 0.05. 6.2 − 0.05 = 6.15."
],
[
"Calculate (3 × 10⁵) × (4 × 10³).",
[
"1.2 × 10⁹",
"1.2 × 10⁸",
"7 × 10⁸",
"1.2 × 10¹⁵"
],
"3 × 4 = 12 and 10⁵ × 10³ = 10⁸. 12 × 10⁸ = 1.2 × 10⁹."
],
[
"A room is 4.2 m by 3.6 m, each correct to 1 decimal place. What is the largest possible area?",
[
"15.5 m²",
"15.1 m²",
"15.9 m²",
"14.7 m²"
],
"Use both upper bounds: 4.25 × 3.65 = 15.5."
]
]
},
"math2": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Arithmetic sequences",
"goal": "Read the key points, then answer the questions.",
"key": [
"You add the same number d each time.",
"n-th term: uₙ = u₁ + (n − 1)d",
"Sum of n terms: Sₙ = n ÷ 2 × (2u₁ + (n − 1)d)",
"Example: 4, 7, 10, ... has d = 3, so u₁₀ = 4 + 9 × 3 = 31."
],
"quiz": [
[
"What is the 20th term of 5, 9, 13, ...?",
[
"81",
"85",
"80",
"76"
],
"d = 4. u₂₀ = 5 + 19 × 4 = 81."
],
[
"What is the sum of the first 10 terms of 5, 9, 13, ...?",
[
"230",
"41",
"460",
"250"
],
"S₁₀ = 10 ÷ 2 × (2 × 5 + 9 × 4) = 5 × 46 = 230."
],
[
"The 3rd term is 11 and the 7th term is 27. What is d?",
[
"4",
"16",
"8",
"2.3"
],
"From the 3rd to the 7th is 4 steps. (27 − 11) ÷ 4 = 4."
],
[
"A theatre has 20 seats in row 1. Each row has 3 more seats than the row in front. Which row has 62 seats?",
[
"Row 15",
"Row 14",
"Row 21",
"Row 42"
],
"20 + (n − 1) × 3 = 62, so n − 1 = 14 and n = 15."
],
[
"Mei saves $50 in week 1. Each week she saves $5 more than the week before. How much has she saved in total after 12 weeks?",
[
"$930",
"$105",
"$960",
"$1,260"
],
"S₁₂ = 12 ÷ 2 × (2 × 50 + 11 × 5) = 930. $105 is only week 12."
]
]
},
"math3": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Geometric sequences",
"goal": "Read the key points, then answer the questions.",
"key": [
"You multiply by the same number r each time. r = second term ÷ first term.",
"n-th term: uₙ = u₁ × rⁿ⁻¹",
"Sum of n terms: Sₙ = u₁(rⁿ − 1) ÷ (r − 1)",
"“Increases by 3%” means × 1.03. “Decreases by 15%” means × 0.85."
],
"quiz": [
[
"What is the 8th term of 3, 6, 12, ...?",
[
"384",
"768",
"24",
"192"
],
"r = 2. u₈ = 3 × 2⁷ = 384."
],
[
"What is the common ratio of 80, 60, 45, ...?",
[
"0.75",
"−20",
"1.33",
"0.25"
],
"60 ÷ 80 = 0.75, and 45 ÷ 60 = 0.75."
],
[
"What is the sum of the first 5 terms of 2, 6, 18, ...?",
[
"242",
"162",
"486",
"80"
],
"r = 3. S₅ = 2 × (3⁵ − 1) ÷ 2 = 242."
],
[
"A car costs $30,000. It loses 15% of its value every year. What is it worth after 4 years?",
[
"$15,660",
"$12,000",
"$18,424",
"$4,500"
],
"30,000 × 0.85⁴ = 15,660. Multiply four times."
],
[
"A town has 20,000 people and grows by 3% per year. After how many full years is the population first above 25,000?",
[
"8",
"7",
"9",
"25"
],
"20,000 × 1.03⁷ = 24,597 and 20,000 × 1.03⁸ = 25,335."
],
[
"A ball is dropped from 2 m. After each bounce it reaches 70% of the height before. How high does it go after the 3rd bounce?",
[
"0.686 m",
"0.980 m",
"1.40 m",
"0.480 m"
],
"2 × 0.7³ = 0.686. The first bounce is 2 × 0.7."
]
]
},
"math4": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Compound interest and loans",
"goal": "Read the key points, then answer the questions.",
"key": [
"Future value: FV = PV × (1 + r ÷ (100k))^(kn), where k = number of times per year and n = years.",
"TI-Nspire: Menu → Finance → Finance Solver. Money you receive is positive (+). Money you pay is negative (−).",
"PpY and CpY = 12 for monthly.",
"Interest paid on a loan = all payments − amount borrowed."
],
"quiz": [
[
"You invest $2,000 at 4% per year, compounded yearly. What is it worth after 5 years?",
[
"$2,433.31",
"$2,400.00",
"$2,080.00",
"$10,400.00"
],
"2,000 × 1.04⁵ = 2,433.31. $2,400 is simple interest."
],
[
"You invest $5,000 at 6% per year, compounded monthly. What is it worth after 3 years?",
[
"$5,983.40",
"$5,955.08",
"$5,900.00",
"$5,075.38"
],
"Each month 6 ÷ 12 = 0.5%. 5,000 × 1.005³⁶ = 5,983.40."
],
[
"You borrow $12,000 for 4 years at 6% per year, compounded monthly. What is the monthly payment?",
[
"$281.82",
"$250.00",
"$310.00",
"$60.00"
],
"Finance Solver: N = 48, I = 6, PV = 12000, FV = 0, PpY = CpY = 12. Pmt = −281.82."
],
[
"You borrow $100,000 and pay $600 per month for 20 years. How much interest do you pay in total?",
[
"$44,000",
"$144,000",
"$12,000",
"$100,000"
],
"600 × 12 × 20 = 144,000. 144,000 − 100,000 = 44,000."
],
[
"A bank pays 5% interest and inflation is 2%. About how much does the real value grow per year?",
[
"3%",
"7%",
"2.5%",
"10%"
],
"Real rate ≈ interest rate − inflation rate."
],
[
"$8,000 grows to $10,000 in 5 years. The interest is compounded yearly. What is the yearly rate?",
[
"4.56%",
"5%",
"25%",
"4.00%"
],
"8,000 × (1 + r)⁵ = 10,000, so 1 + r = 1.25^(1/5) = 1.0456."
]
]
},
"math5": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Straight lines",
"goal": "Read the key points, then answer the questions.",
"key": [
"Gradient m = (y₂ − y₁) ÷ (x₂ − x₁)",
"Equation: y = mx + c, or y − y₁ = m(x − x₁)",
"Parallel lines have the same gradient. Perpendicular gradients multiply to −1.",
"In a real situation, m is the change for each 1 unit, and c is the starting value."
],
"quiz": [
[
"What is the gradient of the line through (2, 3) and (6, 11)?",
[
"2",
"0.5",
"4",
"8"
],
"(11 − 3) ÷ (6 − 2) = 2."
],
[
"A line is perpendicular to y = 4x − 1. What is its gradient?",
[
"−1/4",
"4",
"−4",
"1/4"
],
"4 × (−1/4) = −1. Turn it over and change the sign."
],
[
"A taxi costs $4 plus $0.80 per km. What is the cost of a 15 km trip?",
[
"$16",
"$12",
"$72",
"$19"
],
"4 + 0.80 × 15 = 16."
],
[
"A line has gradient 3 and passes through (2, 1). What is its equation?",
[
"y = 3x − 5",
"y = 3x + 1",
"y = 3x + 5",
"y = 3x − 1"
],
"1 = 3 × 2 + c, so c = −5."
],
[
"The cost of making n shirts is C = 25n + 300. What does 300 mean?",
[
"The cost before any shirts are made",
"The cost of each shirt",
"The number of shirts",
"The profit"
],
"It is the value of C when n = 0. Each shirt costs 25."
],
[
"Where do y = 2x + 1 and y = −x + 10 meet?",
[
"(3, 7)",
"(7, 3)",
"(9, 19)",
"(4, 6)"
],
"2x + 1 = −x + 10, so 3x = 9 and x = 3. Then y = 7."
]
]
},
"math6": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Functions",
"goal": "Read the key points, then answer the questions.",
"key": [
"f(3) means “put 3 in place of x”. Use brackets for negative numbers.",
"Domain: the x values you can use. Range: the y values that come out.",
"Inverse: if f(5) = 12, then f⁻¹(12) = 5. To find it, swap x and y and solve for y.",
"y-intercept: put x = 0. Zeros (roots): solve f(x) = 0."
],
"quiz": [
[
"f(x) = 2x² − 3. What is f(−2)?",
[
"5",
"−11",
"13",
"1"
],
"2 × (−2)² − 3 = 2 × 4 − 3 = 5."
],
[
"What is the domain of f(x) = √(x − 4)?",
[
"x ≥ 4",
"x ≤ 4",
"x ≥ −4",
"All real numbers"
],
"You cannot take the square root of a negative number, so x − 4 ≥ 0."
],
[
"f(5) = 12. What is f⁻¹(12)?",
[
"5",
"12",
"1/12",
"60"
],
"The inverse goes back from the output to the input."
],
[
"f(x) = 3x + 6. What is f⁻¹(x)?",
[
"(x − 6) ÷ 3",
"3x − 6",
"1 ÷ (3x + 6)",
"x ÷ 3 − 6"
],
"x = 3y + 6, so 3y = x − 6 and y = (x − 6) ÷ 3."
],
[
"Where does the graph of f(x) = x² − 5x + 6 cross the y-axis?",
[
"(0, 6)",
"(6, 0)",
"(2, 0)",
"(3, 0)"
],
"Put x = 0. (2, 0) and (3, 0) are on the x-axis."
],
[
"f(x) = x² + 2 for −1 ≤ x ≤ 3. What is the range of f?",
[
"2 ≤ y ≤ 11",
"3 ≤ y ≤ 11",
"0 ≤ y ≤ 9",
"−1 ≤ y ≤ 3"
],
"The lowest point is at x = 0, where y = 2. At x = 3, y = 11."
]
]
},
"math7": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Quadratic and exponential models",
"goal": "Read the key points, then answer the questions.",
"key": [
"Quadratic y = ax² + bx + c: the maximum or minimum is at x = −b ÷ (2a). Put it back in to find y.",
"Exponential y = k × aˣ + c: the line y = c is the horizontal asymptote (the long-term value).",
"a = 1.08 means +8% each time. a = 0.9 means −10% each time.",
"Starting value: put x = 0. Any number to the power 0 is 1."
],
"quiz": [
[
"The height of a ball is h = −5t² + 20t + 1. At what time is it highest?",
[
"t = 2",
"t = 4",
"t = 20",
"t = 21"
],
"t = −20 ÷ (2 × −5) = 2."
],
[
"For the same ball, h = −5t² + 20t + 1, what is the maximum height?",
[
"21 m",
"2 m",
"1 m",
"41 m"
],
"Put t = 2: −5 × 4 + 40 + 1 = 21."
],
[
"A population is P = 500 × 1.08ᵗ, where t is in years. How fast does it grow?",
[
"8% per year",
"1.08% per year",
"108% per year",
"500 per year"
],
"1.08 = 1 + 0.08."
],
[
"The temperature of a cup of tea is T = 22 + 68 × 0.9ᵗ. What temperature does it approach after a long time?",
[
"22 °C",
"90 °C",
"68 °C",
"0 °C"
],
"0.9ᵗ gets close to 0, so T gets close to 22."
],
[
"For the same tea, T = 22 + 68 × 0.9ᵗ, what is the temperature at the start?",
[
"90 °C",
"68 °C",
"22 °C",
"61.2 °C"
],
"At t = 0, 0.9⁰ = 1, so T = 22 + 68 = 90."
],
[
"There are N = 120 × 2^(t/3) bacteria after t hours. How many are there after 6 hours?",
[
"480",
"240",
"720",
"7,680"
],
"6 ÷ 3 = 2, so N = 120 × 2² = 480."
],
[
"The depth of water in a harbour is h = 3 sin(30t°) + 5 metres after t hours. How long is one full cycle?",
[
"12 hours",
"30 hours",
"3 hours",
"6 hours"
],
"Period = 360 ÷ 30 = 12."
]
]
},
"math8": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Differentiation",
"goal": "Read the key points, then answer the questions.",
"key": [
"Rule: axⁿ becomes n × a × xⁿ⁻¹. Multiply by the power, then take 1 from the power.",
"A number alone becomes 0, and 5x becomes 5.",
"Write fractions as powers first: 1 ÷ x² = x⁻²",
"f′(x) is the gradient. f′(x) > 0: increasing. f′(x) < 0: decreasing."
],
"quiz": [
[
"Differentiate 4x³.",
[
"12x²",
"4x²",
"12x³",
"7x²"
],
"3 × 4 = 12, and the power goes from 3 to 2."
],
[
"f(x) = x² − 6x + 5. What is f′(x)?",
[
"2x − 6",
"2x − 1",
"x − 6",
"2x + 5"
],
"x² → 2x, −6x → −6, 5 → 0."
],
[
"f(x) = x³ − 3x² + 2. What is the gradient of the curve at x = 3?",
[
"9",
"2",
"27",
"0"
],
"f′(x) = 3x² − 6x, so f′(3) = 27 − 18 = 9. 2 is f(3)."
],
[
"Differentiate 3x⁻².",
[
"−6x⁻³",
"−6x⁻¹",
"6x⁻³",
"−6x"
],
"−2 × 3 = −6, and −2 − 1 = −3."
],
[
"A tank holds V = 3t² + 10t litres after t minutes. How fast is the volume increasing at t = 5?",
[
"40 litres per minute",
"125 litres per minute",
"30 litres per minute",
"25 litres per minute"
],
"V′ = 6t + 10, so V′(5) = 40. 125 is the volume at t = 5."
],
[
"At which x does f(x) = x³ − 12x have a local minimum?",
[
"x = 2",
"x = −2",
"x = 0",
"x = 4"
],
"f′(x) = 3x² − 12 = 0 gives x = 2 or x = −2. The graph shows that the minimum is at x = 2."
]
]
},
"math9": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Tangents and normals",
"goal": "Read the key points, then answer the questions.",
"key": [
"Step 1: find the point. Put x into f(x) to get y.",
"Step 2: find the gradient m. Put x into f′(x).",
"Step 3: tangent: y − y₁ = m(x − x₁)",
"Normal: it is perpendicular, so use −1 ÷ m as the gradient, with the same point."
],
"quiz": [
[
"f(x) = x² + 3x. What is the gradient of the curve at x = 2?",
[
"7",
"10",
"5",
"4"
],
"f′(x) = 2x + 3, so f′(2) = 7. 10 is f(2), the y value."
],
[
"f(x) = x² + 3x. What is the tangent at x = 2?",
[
"y = 7x − 4",
"y = 7x + 10",
"y = 10x + 7",
"y = 7x − 10"
],
"The point is (2, 10) and the gradient is 7. y − 10 = 7(x − 2)."
],
[
"The tangent at a point has gradient 7. What is the gradient of the normal there?",
[
"−1/7",
"7",
"−7",
"1/7"
],
"The normal is perpendicular: 7 × (−1/7) = −1."
],
[
"At which x is the gradient of f(x) = x² − 8x equal to 0?",
[
"x = 4",
"x = 8",
"x = 0",
"x = −16"
],
"f′(x) = 2x − 8 = 0, so x = 4."
],
[
"Find the normal to y = x² at the point (1, 1).",
[
"y = −½x + 1.5",
"y = 2x − 1",
"y = −2x + 3",
"y = ½x + 0.5"
],
"The gradient of the tangent is 2, so the normal has gradient −½. y − 1 = −½(x − 1)."
]
]
},
"math10": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Optimization and integration",
"goal": "Read the key points, then answer the questions.",
"key": [
"Maximum or minimum: solve f′(x) = 0. Then put x back into f(x) if the question asks for the value.",
"Integration: axⁿ becomes a × xⁿ⁺¹ ÷ (n + 1). Do not forget + C.",
"Area under a curve = definite integral. TI-Nspire: Menu → Calculus → Numerical Integral.",
"Trapezoid rule: h ÷ 2 × (first + last + 2 × the others)"
],
"quiz": [
[
"Find ∫ 6x² dx.",
[
"2x³ + C",
"12x + C",
"6x³ + C",
"3x³ + C"
],
"The power goes up to 3, and 6 ÷ 3 = 2."
],
[
"Find the area under y = 2x from x = 0 to x = 3.",
[
"9",
"6",
"3",
"18"
],
"The integral is x². 3² − 0² = 9."
],
[
"Heights 3, 5, 6 and 4 are 2 units apart. Estimate the area with the trapezoid rule.",
[
"29",
"36",
"14.5",
"18"
],
"2 ÷ 2 × (3 + 4 + 2 × (5 + 6)) = 29."
],
[
"Profit is P = −2x² + 40x − 50, where x is the price in dollars. Which price gives the maximum profit?",
[
"$10",
"$20",
"$40",
"$150"
],
"P′ = −4x + 40 = 0, so x = 10."
],
[
"For the same business, P = −2x² + 40x − 50, what is the maximum profit?",
[
"$150",
"$10",
"$350",
"$200"
],
"Put x = 10: −200 + 400 − 50 = 150. Read if the question asks for x or for P."
],
[
"dy/dx = 4x − 3, and the curve passes through (2, 5). What is y?",
[
"y = 2x² − 3x + 3",
"y = 2x² − 3x + 5",
"y = 4x² − 3x − 5",
"y = 2x² − 3x"
],
"y = 2x² − 3x + C. 5 = 8 − 6 + C, so C = 3."
]
]
},
"math11": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Trigonometry",
"goal": "Read the key points, then answer the questions.",
"key": [
"Right triangle: sin = opp ÷ hyp, cos = adj ÷ hyp, tan = opp ÷ adj",
"Sine rule: a ÷ sin A = b ÷ sin B. Use it when you know a side and its opposite angle.",
"Cosine rule: c² = a² + b² − 2ab cos C. Use it for two sides and the angle between them, or three sides.",
"Area = ½ab sin C. Check that your calculator is in degrees."
],
"quiz": [
[
"In a right triangle, the side opposite angle A is 5 and the adjacent side is 12. What is A?",
[
"22.6°",
"67.4°",
"24.6°",
"0.417°"
],
"tan A = 5 ÷ 12, so A = tan⁻¹(5 ÷ 12) = 22.6°."
],
[
"Two sides are 7 and 9, and the angle between them is 60°. How long is the third side?",
[
"8.19",
"11.4",
"13.9",
"67"
],
"c² = 49 + 81 − 2 × 7 × 9 × cos 60° = 67, so c = 8.19."
],
[
"Two sides are 7 and 9, and the angle between them is 60°. What is the area of the triangle?",
[
"27.3",
"31.5",
"15.8",
"54.6"
],
"½ × 7 × 9 × sin 60° = 27.3."
],
[
"In triangle ABC, angle A = 40°, angle B = 75° and BC = 8 cm. How long is AC?",
[
"12.0 cm",
"5.32 cm",
"7.73 cm",
"11.3 cm"
],
"Sine rule: AC ÷ sin 75° = 8 ÷ sin 40°. BC is opposite A, and AC is opposite B."
],
[
"From the top of a 40 m cliff, the angle of depression of a boat is 25°. How far is the boat from the bottom of the cliff?",
[
"85.8 m",
"18.7 m",
"94.6 m",
"44.1 m"
],
"tan 25° = 40 ÷ d, so d = 40 ÷ tan 25° = 85.8."
],
[
"A ship sails 10 km north and then 6 km east. What is its bearing from the start?",
[
"031°",
"059°",
"329°",
"037°"
],
"tan θ = 6 ÷ 10, so θ = 31.0°. A bearing is measured clockwise from north."
]
]
},
"math12": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Circles, volume and Voronoi diagrams",
"goal": "Read the key points, then answer the questions.",
"key": [
"Arc length = θ ÷ 360 × 2πr. Sector area = θ ÷ 360 × πr²",
"Cone volume = ⅓πr²h. The formulas are in the formula booklet.",
"Voronoi edge: every point on it is the same distance from two sites. It is part of a perpendicular bisector.",
"Perpendicular bisector: find the midpoint, then use −1 ÷ (gradient of AB)."
],
"quiz": [
[
"A sector has radius 6 cm and angle 80°. How long is the arc?",
[
"8.38 cm",
"25.1 cm",
"37.7 cm",
"480 cm"
],
"80 ÷ 360 × 2 × π × 6 = 8.38. 25.1 is the area."
],
[
"A cone has radius 3 cm and height 10 cm. What is its volume?",
[
"94.2 cm³",
"283 cm³",
"31.4 cm³",
"188 cm³"
],
"⅓ × π × 3² × 10 = 94.2. Do not forget ⅓."
],
[
"Two sites in a Voronoi diagram are A(1, 2) and B(7, 2). What is the equation of the edge between them?",
[
"x = 4",
"y = 2",
"y = 4",
"x = 3"
],
"The midpoint is (4, 2). AB is horizontal, so the edge is vertical."
],
[
"A is (2, 1) and B is (6, 5). What is the perpendicular bisector of AB?",
[
"y = −x + 7",
"y = x − 1",
"y = −x + 3",
"y = x + 7"
],
"Midpoint (4, 3). The gradient of AB is 1, so use −1. 3 = −4 + c, so c = 7."
],
[
"You want a point inside a Voronoi diagram that is as far as possible from the nearest town. Which points do you check?",
[
"The vertices, where the edges meet",
"The towns",
"The midpoints between towns",
"The middle of the largest cell"
],
"This is the “toxic waste dump” problem. A vertex is the same distance from three towns."
],
[
"What is the volume of a sphere with radius 6 cm?",
[
"905 cm³",
"452 cm³",
"288 cm³",
"679 cm³"
],
"4/3 × π × 6³ = 905. 452 is the surface area."
]
]
},
"math13": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Describing data",
"goal": "Read the key points, then answer the questions.",
"key": [
"Mean = total ÷ number of values. Median = middle value when the data is in order.",
"IQR = Q₃ − Q₁",
"Outlier: below Q₁ − 1.5 × IQR or above Q₃ + 1.5 × IQR",
"Grouped data: use the middle value of each class to estimate the mean."
],
"quiz": [
[
"What is the mean of 4, 7, 7, 9 and 13?",
[
"8",
"7",
"9",
"40"
],
"40 ÷ 5 = 8. The median and the mode are both 7."
],
[
"Q₁ = 12 and Q₃ = 20. Values above which number are outliers?",
[
"32",
"28",
"24",
"40"
],
"IQR = 8. 20 + 1.5 × 8 = 32."
],
[
"A teacher adds 5 marks to every score. What happens to the standard deviation?",
[
"It does not change",
"It goes up by 5",
"It is 5 times larger",
"It goes down by 5"
],
"All the scores move together, so the spread is the same. The mean goes up by 5."
],
[
"4 students took 0–10 minutes and 6 students took 10–20 minutes. Estimate the mean time.",
[
"11 min",
"10 min",
"15 min",
"8 min"
],
"(5 × 4 + 15 × 6) ÷ 10 = 11."
],
[
"You choose every 10th name from a list. Which sampling method is this?",
[
"Systematic",
"Simple random",
"Stratified",
"Quota"
],
"You use a fixed step through the list."
],
[
"The mean of five numbers is 12. Four of them are 8, 10, 13 and 14. What is the fifth?",
[
"15",
"12",
"11",
"17"
],
"The total is 5 × 12 = 60. 60 − 45 = 15."
]
]
},
"math14": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Correlation and regression",
"goal": "Read the key points, then answer the questions.",
"key": [
"r is between −1 and 1. Near 1 or −1: strong. Near 0: weak. The sign gives the direction.",
"Regression line of y on x: use it to predict y from x. TI-Nspire: Linear Regression (mx+b).",
"Only predict inside the range of the data. Outside it is extrapolation, and it is not reliable.",
"Spearman’s rank uses the order of the data, so it also works for a curve that always goes up."
],
"quiz": [
[
"r = −0.92. What does this show?",
[
"Strong negative correlation",
"Weak negative correlation",
"Strong positive correlation",
"No correlation"
],
"It is close to −1."
],
[
"The regression line is y = 2.4x + 15. Predict y when x = 10.",
[
"39",
"24",
"174",
"27.4"
],
"2.4 × 10 + 15 = 39."
],
[
"The data has x values from 5 to 20. Why is a prediction at x = 40 not reliable?",
[
"It is extrapolation",
"The correlation is negative",
"40 is an even number",
"The line has no intercept"
],
"We do not know if the pattern continues outside the data."
],
[
"The points follow a curve that always goes up, but not a straight line. Which is best?",
[
"Spearman’s rank",
"Pearson’s r",
"The mean",
"The t-test"
],
"Pearson’s r only measures a straight-line pattern."
],
[
"y = 2.4x + 15 gives a plant’s height in cm after x weeks. What does 2.4 mean?",
[
"The plant grows about 2.4 cm per week",
"The plant is 2.4 cm tall at the start",
"The plant grows for 2.4 weeks",
"The final height is 2.4 cm"
],
"The gradient is the change in y for each 1 unit of x. The start is 15 cm."
]
]
},
"math15": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Probability and expected value",
"goal": "Read the key points, then answer the questions.",
"key": [
"P(A or B) = P(A) + P(B) − P(A and B)",
"P(A given B) = P(A and B) ÷ P(B)",
"“Without replacement”: both the top and the bottom number change for the second pick.",
"Expected value = add up (value × probability). “How many do you expect?” is a number, not a probability."
],
"quiz": [
[
"A bag has 3 red and 5 blue balls. You take 2 without replacement. What is P(both red)?",
[
"3/28",
"9/64",
"3/8",
"3/32"
],
"3/8 × 2/7 = 6/56 = 3/28."
],
[
"P(A) = 0.5, P(B) = 0.4 and P(A and B) = 0.2. What is P(A or B)?",
[
"0.7",
"0.9",
"0.2",
"1.1"
],
"0.5 + 0.4 − 0.2 = 0.7. The middle part was counted twice."
],
[
"P(A) = 0.6, P(B) = 0.4 and P(A and B) = 0.2. What is P(A given B)?",
[
"0.5",
"0.33",
"0.2",
"0.8"
],
"0.2 ÷ 0.4 = 0.5. Divide by the probability of the condition, B."
],
[
"A game costs $3. You win $10 with probability 0.2, and nothing if you lose. What is your expected gain?",
[
"−$1",
"$2",
"$7",
"$1"
],
"10 × 0.2 = 2, then 2 − 3 = −1. On average you lose $1 per game."
],
[
"You roll a fair dice 60 times. How many sixes do you expect?",
[
"10",
"1/6",
"6",
"30"
],
"60 × 1/6 = 10. The question asks “how many”, so the answer is a number."
],
[
"In a class of 30, 18 play football, 12 play tennis and 5 play both. What is P(a student plays neither)?",
[
"1/6",
"0",
"1/5",
"5/6"
],
"18 + 12 − 5 = 25 play something. 5 ÷ 30 = 1/6."
],
[
"X can be 1, 2, 3 or 4 with probabilities 0.1, 0.3, k and 0.2. What is E(X)?",
[
"2.7",
"2.5",
"0.4",
"10"
],
"The probabilities add up to 1, so k = 0.4. E(X) = 0.1 + 0.6 + 1.2 + 0.8 = 2.7."
]
]
},
"math16": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Binomial and normal distributions",
"goal": "Read the key points, then answer the questions.",
"key": [
"Binomial: n fixed trials, the same p each time. Mean = np",
"TI-Nspire: binomPdf(n, p, x) for exactly x. binomCdf(n, p, low, high) for a range.",
"Normal: normCdf(low, high, μ, σ) gives a probability. invNorm(area on the left, μ, σ) gives a value.",
"Always draw the bell curve and shade the part you want."
],
"quiz": [
[
"A test has 10 questions with 4 choices each. You guess every answer. What is P(exactly 3 correct)?",
[
"0.250",
"0.776",
"0.0156",
"0.300"
],
"binomPdf(10, 0.25, 3) = 0.250. 0.776 is P(3 or fewer)."
],
[
"X follows B(20, 0.3). What is the mean of X?",
[
"6",
"14",
"4.2",
"0.3"
],
"np = 20 × 0.3 = 6."
],
[
"X is normal with mean 50 and standard deviation 5. About what percentage is between 45 and 55?",
[
"68%",
"95%",
"50%",
"34%"
],
"This is 1 standard deviation on each side of the mean."
],
[
"Heights are normal with mean 170 cm and standard deviation 8 cm. What is P(taller than 180 cm)?",
[
"0.106",
"0.894",
"0.500",
"0.250"
],
"normCdf(180, 9E99, 170, 8) = 0.106. 0.894 is P(shorter than 180)."
],
[
"Heights are normal with mean 170 cm and standard deviation 8 cm. 90% of people are shorter than h. What is h?",
[
"180 cm",
"160 cm",
"172 cm",
"187 cm"
],
"invNorm(0.9, 170, 8) = 180 (3 s.f.). 90% is on the left."
],
[
"5% of phones are defective. You check 12 phones. What is P(at least one is defective)?",
[
"0.460",
"0.540",
"0.341",
"0.600"
],
"1 − P(0) = 1 − 0.95¹² = 0.460. 0.341 is P(exactly one)."
]
]
},
"math17": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Hypothesis tests",
"goal": "Read the key points, then answer the questions.",
"key": [
"H₀ is the “nothing special” statement. H₁ is what you are testing for.",
"p-value less than the significance level: reject H₀. Otherwise: do not reject H₀.",
"χ² test for independence: df = (rows − 1) × (columns − 1). Expected = row total × column total ÷ grand total.",
"t-test: compares the means of two groups."
],
"quiz": [
[
"The p-value is 0.03 and the significance level is 5%. What do you do?",
[
"Reject H₀",
"Do not reject H₀",
"Reject H₁",
"Do the test again"
],
"0.03 is less than 0.05."
],
[
"A χ² test for independence uses a table with 3 rows and 4 columns. How many degrees of freedom are there?",
[
"6",
"12",
"7",
"5"
],
"(3 − 1) × (4 − 1) = 6."
],
[
"You test if favourite sport depends on grade. What is H₀?",
[
"Sport and grade are independent",
"Sport depends on grade",
"All sports are equally popular",
"The means are equal"
],
"H₀ says that there is no connection."
],
[
"The row total is 40, the column total is 30 and the grand total is 120. What is the expected value?",
[
"10",
"35",
"70",
"1,200"
],
"40 × 30 ÷ 120 = 10."
],
[
"You want to know if two classes have different mean scores. Which test do you use?",
[
"t-test",
"χ² test for independence",
"χ² goodness of fit test",
"Spearman’s rank"
],
"A t-test compares two means."
]
]
},
"math18": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [],
"help": [],
"fills": [],
"title": "Mixed review",
"goal": "10 questions from all topics. The ones you missed come first.",
"quiz": [],
"mix": 10
}
});
