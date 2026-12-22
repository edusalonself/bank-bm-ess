// Daily content. In fills and quiz, the first option is the correct one.
const DATA={
"bm1": {
"terms": [
[
"investment appraisal",
"Methods used to judge whether an investment project is worth its cost.",
"投資評価"
],
[
"net cash flow",
"Cash inflows minus cash outflows in a period.",
"純現金収支（入金−出金）"
],
[
"payback period",
"The time it takes for a project to earn back its original cost.",
"元が取れるまでの期間"
],
[
"average rate of return (ARR)",
"The average annual profit of a project as a percentage of its cost.",
"1年平均の利益が費用の何%か"
],
[
"net present value (NPV)",
"The total present value of future cash flows minus the original cost.",
"将来のお金を今の価値に直した利益"
]
],
"hints": [
[
"(a)",
"The features of a type of company. No calculation.",
"Who can buy the shares? How much can the owners lose?",
"Shares cannot be sold to ..."
],
[
"(b)(i)",
"When does MG get its $150,000 back?",
"Add year by year. How much after year 3? Then: amount still needed ÷ next year’s cash flow × 12.",
"30,000 + 40,000 + 50,000 = ..."
],
[
"(b)(ii)",
"What percentage of the cost is the average yearly profit?",
"(Total − cost) ÷ 5 years ÷ cost × 100",
"Total = 240,000. Profit = 240,000 − 150,000 = ..."
],
[
"(c)",
"How much is gained in today’s money?",
"Multiply all five cash flows by their factors, add them, then subtract 150,000.",
"30,000 × 0.9259 = 27,777"
],
[
"(d)",
"What does payback not look at?",
"It ignores money that comes in after the cost is recovered. Use a number from the table.",
"One disadvantage is that payback ignores ... For MG, ..."
]
],
"ex": [
[
"bm01-1.webp",
1391,
893
],
[
"bm01-2.webp",
1367,
190
]
],
"fill": [
[
"bm01-3.webp",
1391,
425
]
],
"nb": [
[
"bm01-4.webp",
1390,
1022
]
],
"help": [],
"min": 60,
"title": "Investment appraisal (payback, ARR, NPV)",
"goal": "Use three calculations to decide if a project is worth its cost.",
"fills": [
[
"A  Total after year 2",
[
"14,000",
"8,000",
"22,000"
],
"Add year 1 and year 2."
],
[
"B  Still needed",
[
"6,000",
"14,000",
"34,000"
],
"Take the total so far away from 20,000."
],
[
"C  Months",
[
"9",
"6",
"16"
],
"6,000 ÷ 8,000 × 12"
],
[
"D  Total of all four years",
[
"32,000",
"22,000",
"52,000"
],
"Add the four cash flows. Do not add the cost."
],
[
"E  Profit",
[
"12,000",
"32,000",
"14,000"
],
"Total minus cost."
],
[
"F  Average per year",
[
"3,000",
"8,000",
"4,000"
],
"There are four years."
],
[
"G  ARR (%)",
[
"15",
"60",
"40"
],
"Use the average yearly profit, not the total profit."
]
],
"quiz": [
[
"A project costs $9,000 and brings in $4,000 every year. What is the payback period?",
[
"2 years 3 months",
"2 years 1 month",
"2 years 9 months",
"3 years"
],
"After 2 years: $8,000. Still needed: $1,000. 1,000 ÷ 4,000 × 12 = 3 months."
],
[
"Which figure do you divide by the cost to find ARR?",
[
"The average annual profit",
"The total cash inflow",
"The total profit",
"The net present value"
],
"Take the cost away from the total, then divide by the number of years."
],
[
"A project costs $50,000 and brings in $80,000 in total over 5 years. What is the ARR?",
[
"12%",
"60%",
"32%",
"7.5%"
],
"Profit 30,000 ÷ 5 = 6,000 per year. 6,000 ÷ 50,000 × 100 = 12%."
],
[
"You will receive $10,000 in year 2. The discount factor is 0.8264. What is its present value?",
[
"$8,264",
"$12,101",
"$1,736",
"$16,528"
],
"Multiply the cash flow by its discount factor. Do not divide."
],
[
"The NPV of a project is −$1,500. What does this mean?",
[
"Its future cash flows are worth less today than its cost",
"It makes a cash loss in every year",
"It takes 1,500 days to pay back",
"Its cost was only $1,500"
],
"NPV is the present value of the cash flows minus the cost."
]
]
},
"bm2": {
"terms": [
[
"fixed costs",
"Costs that do not change with the level of output, e.g. rent.",
"固定費（家賃など）"
],
[
"variable costs",
"Costs that change in proportion to output, e.g. raw materials.",
"変動費（材料費など）"
],
[
"contribution per unit",
"Selling price minus variable cost per unit.",
"1個売るごとに残るお金"
],
[
"break-even quantity",
"The level of output at which total revenue equals total costs.",
"利益も損もゼロの販売量"
],
[
"margin of safety",
"Actual output minus break-even output.",
"赤字まであと何個の余裕か"
],
[
"depreciation",
"The fall in the value of a non-current asset over time.",
"減価償却"
]
],
"hints": [
[
"(a)",
"What are fixed costs?",
"Say what happens to them when output changes, then give an example.",
"Fixed costs are costs that do not ..."
],
[
"(b)(i)",
"How many lamps give zero profit?",
"Fixed costs ÷ (price − variable cost)",
"Contribution = 40 − 25 = ..."
],
[
"(b)(ii)",
"How many lamps give a profit of $30,000?",
"Add 30,000 to the top number from (b)(i).",
"(60,000 + 30,000) ÷ ..."
],
[
"(c)",
"How much value does the machine lose each year?",
"(Cost − residual value) ÷ years",
"(80,000 − 8,000) ÷ ..."
],
[
"(d)",
"When material costs rise, what goes down and what goes up?",
"Glass is a variable cost. If it rises, contribution falls. So does LL need more or fewer sales?",
"Glass is a variable cost, so LL’s contribution per lamp would ..."
]
],
"ex": [
[
"bm02-1.webp",
1391,
570
]
],
"fill": [
[
"bm02-2.webp",
1391,
371
]
],
"nb": [
[
"bm02-3.webp",
1391,
1082
]
],
"help": [],
"min": 60,
"title": "Break-even, target profit and depreciation",
"goal": "Find how many units a business must sell, and how fast a machine loses value.",
"fills": [
[
"A  Contribution",
[
"8",
"12",
"32"
],
"Price minus variable cost."
],
[
"B  Break-even",
[
"500",
"200",
"333"
],
"Divide by the contribution, not by the price."
],
[
"C  Target profit to add",
[
"2,400",
"4,000",
"1,600"
],
"Add the target profit to the fixed costs."
],
[
"D  T-shirts for the target profit",
[
"800",
"300",
"500"
],
"(4,000 + 2,400) ÷ 8"
],
[
"E  Residual value",
[
"1,000",
"9,000",
"4,000"
],
"What is the printer worth at the end?"
],
[
"F  Years",
[
"4",
"2",
"8"
],
"How long does the printer last?"
],
[
"G  Yearly depreciation",
[
"2,000",
"2,250",
"2,500"
],
"Did you subtract the residual value first?"
],
[
"H  Net book value after 2 years",
[
"5,000",
"7,000",
"4,000"
],
"9,000 − 2,000 × 2"
]
],
"quiz": [
[
"Price $30, variable cost $18, fixed costs $6,000. What is the break-even quantity?",
[
"500",
"200",
"333",
"125"
],
"Contribution = 30 − 18 = 12. 6,000 ÷ 12 = 500."
],
[
"The same business wants a profit of $3,000. How many units must it sell?",
[
"750",
"250",
"500",
"300"
],
"(6,000 + 3,000) ÷ 12 = 750."
],
[
"Which is a variable cost for a bakery?",
[
"Flour",
"Shop rent",
"The manager’s salary",
"Insurance"
],
"The bakery uses more flour when it bakes more."
],
[
"A machine costs $21,000 and is worth $3,000 after 6 years. What is the straight-line depreciation per year?",
[
"$3,000",
"$3,500",
"$4,000",
"$18,000"
],
"(21,000 − 3,000) ÷ 6 = 3,000."
],
[
"The rent goes up. Nothing else changes. What happens to the break-even quantity?",
[
"It rises",
"It falls",
"It stays the same",
"It becomes zero"
],
"Fixed costs are higher, so more units are needed to cover them."
]
]
},
"bm3": {
"terms": [
[
"total revenue",
"Price multiplied by quantity sold.",
"売上"
],
[
"total costs",
"Fixed costs plus total variable costs.",
"総費用"
],
[
"cost of sales",
"The direct cost of the goods that were sold.",
"売上原価"
],
[
"gross profit",
"Sales revenue minus cost of sales.",
"粗利"
],
[
"profit before interest and tax",
"Gross profit minus expenses.",
"利息と税金を引く前の利益"
],
[
"retained profit",
"Profit kept in the business after tax and dividends.",
"会社に残す利益"
]
],
"hints": [
[
"(a)",
"Draw three lines and mark where two of them cross.",
"Calculate only two points for each line (0 and 1,000 boxes). Use 0 to 15,000 on the vertical axis.",
"At 0 boxes, TC = 4,000. At 1,000 boxes, TC = 4,000 + 7 × 1,000 = ..."
],
[
"(b)",
"How much is left after selling 800 boxes?",
"Total revenue − total costs. Or contribution × 800 − fixed costs.",
"Total revenue = 15 × 800 = ..."
],
[
"(c)",
"Use the same order as example 2.",
"Subtract in this order: cost of sales, expenses, interest, tax, dividends.",
"Nori Snacks (NS), Statement of profit or loss for the year ended 31 December 2026"
]
],
"ex": [
[
"bm03-1.webp",
1390,
929
],
[
"bm03-2.webp",
1367,
851
]
],
"fill": [
[
"bm03-3.webp",
1390,
433
]
],
"nb": [
[
"bm03-4.webp",
1390,
642
],
[
"bm03-5.webp",
1390,
674
]
],
"help": [],
"min": 60,
"title": "Break-even chart and statement of profit or loss",
"goal": "Draw a correct break-even chart, and calculate profit line by line.",
"fills": [
[
"A  Total revenue at 500",
[
"4,000",
"1,500",
"2,500"
],
"Price × quantity."
],
[
"B  Total costs at 0",
[
"1,500",
"0",
"3"
],
"You pay fixed costs even when you sell nothing."
],
[
"C  Total costs at 500",
[
"3,000",
"1,500",
"4,000"
],
"Fixed costs + 3 × 500"
],
[
"D  Contribution",
[
"5",
"8",
"3"
],
"Price minus variable cost."
],
[
"E  Break-even units",
[
"300",
"188",
"500"
],
"1,500 ÷ contribution"
]
],
"quiz": [
[
"On a break-even chart, where does the total costs line start?",
[
"At the fixed costs on the vertical axis",
"At zero",
"At the break-even point",
"At the maximum output"
],
"When output is 0, the business still pays its fixed costs."
],
[
"Price $12, variable cost $5, fixed costs $2,100. What is the break-even quantity?",
[
"300",
"175",
"420",
"124"
],
"2,100 ÷ (12 − 5) = 300."
],
[
"Sales revenue $80,000, cost of sales $30,000, expenses $25,000. What is the gross profit?",
[
"$50,000",
"$25,000",
"$55,000",
"$80,000"
],
"Gross profit = sales revenue − cost of sales. Expenses come later."
],
[
"Profit before tax is $40,000. Tax is 25%. Dividends are $10,000. What is the retained profit?",
[
"$20,000",
"$30,000",
"$22,500",
"$10,000"
],
"Tax = 10,000. 40,000 − 10,000 − 10,000 = 20,000."
],
[
"In a statement of profit or loss, what do you subtract from sales revenue first?",
[
"Cost of sales",
"Expenses",
"Tax",
"Dividends"
],
"Cost of sales gives you the gross profit."
]
]
},
"bm4": {
"terms": [
[
"non-current assets",
"Items owned by a business that it expects to keep for more than one year.",
"1年以上使う物（建物‧機械）"
],
[
"current assets",
"Cash and items expected to become cash within one year.",
"1年以内に現金になる物"
],
[
"debtors",
"Customers who owe money to the business.",
"お金を払ってもらう相手"
],
[
"creditors",
"Suppliers to whom the business owes money.",
"お金を払う相手"
],
[
"current liabilities",
"Debts that must be paid within one year.",
"1年以内に払う借り"
],
[
"equity",
"The value of the owners’ stake: share capital plus retained earnings.",
"株主の持ち分"
]
],
"hints": [
[
"(a)",
"Who owes money to whom?",
"Look at the hotels and the suppliers in the text. Which is which?",
"Debtors are ... For VF, these are the hotels ..."
],
[
"(b)",
"Use the same order as the example. Find X last.",
"First mark each item: asset, short-term debt, long-term debt or equity. X = net assets − share capital.",
"Verde Furniture (VF), Statement of financial position as at 31 December 2026 ($000)"
],
[
"(c)",
"How much short-term money is left after short-term debts?",
"(Cash + debtors + stock) − (creditors + short-term loans)",
"25 + 35 + 50 = 110"
],
[
"(d)",
"Look at “after 60 days” in the text.",
"Choose one: get paid sooner, hold less stock, or pay suppliers later.",
"VF could reduce its credit period from 60 days to ..."
]
],
"ex": [
[
"bm04-1.webp",
1391,
223
],
[
"bm04-2.webp",
1366,
1385
]
],
"fill": [
[
"bm04-3.webp",
1391,
358
]
],
"nb": [
[
"bm04-4.webp",
1391,
1207
]
],
"help": [],
"min": 60,
"title": "Statement of financial position (balance sheet)",
"goal": "Put what a business owns and what it owes into the correct layout.",
"fills": [
[
"A  Non-current assets",
[
"60",
"80",
"100"
],
"Subtract the depreciation."
],
[
"B  Current assets",
[
"30",
"15",
"50"
],
"Cash + debtors + stock."
],
[
"C  Total assets",
[
"90",
"30",
"60"
],
"A + B"
],
[
"D  Total liabilities",
[
"50",
"30",
"20"
],
"Creditors + long-term borrowings."
],
[
"E  Net assets",
[
"40",
"140",
"50"
],
"Total assets minus total liabilities."
],
[
"F  Total equity",
[
"40",
"10",
"25"
],
"Share capital + retained earnings. It must match E."
]
],
"quiz": [
[
"Which is a current liability?",
[
"Money owed to suppliers next month",
"Stock in the shop",
"Money owed by customers",
"A 10-year bank loan"
],
"It is a debt, and it must be paid within one year."
],
[
"A customer bought goods for $500 and will pay next month. What is this customer to the shop?",
[
"A debtor",
"A creditor",
"A shareholder",
"A supplier"
],
"Debtors owe money to the business."
],
[
"Total assets are $200,000 and total liabilities are $120,000. What is the total equity?",
[
"$80,000",
"$320,000",
"$120,000",
"$200,000"
],
"Net assets = 200,000 − 120,000, and net assets = total equity."
],
[
"Current assets 75, current liabilities 45, property 100. What are the net current assets?",
[
"30",
"130",
"120",
"55"
],
"75 − 45 = 30. Property is not a current asset."
],
[
"Net assets are 80 and share capital is 50. What are the retained earnings?",
[
"30",
"130",
"80",
"50"
],
"Total equity = 80, so 80 − 50 = 30."
]
]
},
"bm5": {
"terms": [
[
"Gross profit margin",
"gross profit ÷ sales revenue × 100",
"高いほど良い"
],
[
"Profit margin",
"profit before interest and tax ÷ sales revenue × 100",
"高いほど良い"
],
[
"ROCE",
"profit before interest and tax ÷ capital employed × 100",
"使ったお金でどれだけ稼いだか"
],
[
"Current ratio",
"current assets ÷ current liabilities",
"1年以内の借りを払えるか"
],
[
"Acid test (quick) ratio",
"(current assets − stock) ÷ current liabilities",
"在庫なしでも払えるか。1未満は注意"
],
[
"Debtor days",
"debtors ÷ total sales revenue × 365",
"何日で払ってもらえるか。短いほど良い"
],
[
"Stock turnover (days)",
"average stock ÷ cost of sales × 365",
"在庫が何日で売れるか"
],
[
"Gearing ratio",
"non-current liabilities ÷ capital employed × 100",
"借金への頼り具合。高いと危険"
]
],
"hints": [
[
"(a)",
"What does liquidity mean?",
"It is about being able to make short-term payments.",
"Liquidity is the ability of a business to ..."
],
[
"(b)(i)",
"How many days do customers take to pay?",
"Debtors ÷ sales revenue × 365",
"80 ÷ 730 × 365"
],
[
"(b)(ii)",
"Can BW pay its short-term debts without selling stock?",
"(Cash + debtors) ÷ current liabilities",
"(20 + 80) ÷ ..."
],
[
"(b)(iii)",
"What percentage of its long-term money is borrowed?",
"First find capital employed: 180 + 120",
"180 ÷ 300 × 100"
],
[
"(c)",
"What is the problem with borrowing a lot?",
"Use two facts: interest rates are expected to rise, and BW wants to borrow more for a second factory.",
"BW’s gearing is ...%, compared with 45%. This means ..."
]
],
"ex": [
[
"bm05-1.webp",
1391,
381
]
],
"fill": [
[
"bm05-2.webp",
1390,
164
],
[
"bm05-3.webp",
1367,
249
]
],
"nb": [
[
"bm05-4.webp",
1390,
1312
]
],
"help": [],
"min": 60,
"title": "Financial ratios",
"goal": "Put numbers into a formula, then say if the result is good or bad.",
"fills": [
[
"A  Sales",
[
"500",
"300",
"200"
],
"Profit margin uses sales revenue."
],
[
"B  Profit margin (%)",
[
"10",
"25",
"60"
],
"50 ÷ 500 × 100"
],
[
"C  Current ratio",
[
"1.5",
"1.08",
"0.67"
],
"All current assets ÷ current liabilities."
],
[
"D  Acid test",
[
"1.08",
"1.5",
"0.42"
],
"Leave out the stock."
],
[
"E  Capital employed",
[
"200",
"120",
"260"
],
"Non-current liabilities + equity."
],
[
"F  Gearing (%)",
[
"40",
"67",
"60"
],
"Divide by capital employed, not by equity."
],
[
"G  ROCE (%)",
[
"25",
"10",
"42"
],
"50 ÷ 200 × 100"
]
],
"quiz": [
[
"Which ratio shows how much a business depends on borrowed money?",
[
"Gearing ratio",
"Acid test ratio",
"Profit margin",
"Stock turnover"
],
"Gearing compares long-term borrowing with capital employed."
],
[
"Debtors $50,000, sales revenue $730,000. What are the debtor days?",
[
"25 days",
"50 days",
"15 days",
"7 days"
],
"50 ÷ 730 × 365 = 25."
],
[
"An acid test ratio is 0.6. What does this suggest?",
[
"It cannot pay its short-term debts without selling stock",
"It makes a profit of 60%",
"Customers pay after 60 days",
"It has too much cash"
],
"Below 1, cash and debtors are smaller than the current liabilities."
],
[
"Non-current liabilities $60,000, equity $140,000. What is the gearing ratio?",
[
"30%",
"43%",
"70%",
"233%"
],
"Capital employed = 200,000. 60,000 ÷ 200,000 × 100 = 30%."
],
[
"Debtor days fall from 60 to 35. What does this mean?",
[
"Customers pay sooner",
"The business sells more",
"Stock stays longer",
"The business borrows more"
],
"A lower number is better for cash flow."
]
]
},
"bm6": {
"terms": [
[
"buffer stock",
"The minimum stock kept in case of unexpected delays or demand.",
"念のための最低在庫"
],
[
"lead time",
"The time between placing an order and receiving it.",
"注文から届くまでの時間"
],
[
"reorder level",
"The stock level at which a new order is placed.",
"注文を出す在庫の量"
],
[
"reorder quantity",
"The amount of stock ordered each time.",
"1回に注文する量"
],
[
"just-in-time (JIT)",
"A system in which stock arrives only when it is needed for production.",
"必要な時に必要な分だけ届く方式"
],
[
"capacity utilization",
"Actual output as a percentage of maximum possible output.",
"稼働率"
]
],
"hints": [
[
"(a)",
"The features of JIT. You do not need to write about PB.",
"Think about stock levels, how often deliveries come, and the relationship with suppliers.",
"Very little or no ..."
],
[
"(b)",
"Just read the chart.",
"(i) The lowest point of the line. (ii) From “order placed” to where the line goes straight up.",
"Buffer stock = ... wheels"
],
[
"(c)",
"How much arrives each time?",
"Maximum − minimum",
"1,200 − ..."
],
[
"(d)",
"Both are part ÷ whole × 100.",
"(i) 3,400 ÷ 4,000 (ii) 68 ÷ 3,400",
"3,400 ÷ 4,000 × 100 = ..."
],
[
"(e)",
"What goes wrong when there is no stock?",
"Use the fact that “deliveries are sometimes late”.",
"With JIT, PB would hold almost no ..., so ..."
]
],
"ex": [
[
"bm06-1.webp",
1390,
833
],
[
"bm06-2.webp",
1367,
163
]
],
"fill": [
[
"bm06-3.webp",
1391,
232
]
],
"nb": [
[
"bm06-4.webp",
1390,
1181
]
],
"help": [],
"min": 60,
"title": "Stock control charts, capacity and defects",
"goal": "Read a stock control chart, and describe a factory’s performance with percentages.",
"fills": [
[
"A  Reorder quantity",
[
"600",
"900",
"1,200"
],
"Maximum minus buffer."
],
[
"B  Used each week",
[
"150",
"300",
"225"
],
"A delivery lasts 4 weeks."
],
[
"C  Used in the lead time",
[
"300",
"150",
"600"
],
"The lead time is 2 weeks."
],
[
"D  Reorder level",
[
"600",
"300",
"900"
],
"Buffer stock + what you use while you wait."
]
],
"quiz": [
[
"Maximum stock is 700 and buffer stock is 100. What is the reorder quantity?",
[
"600",
"800",
"700",
"350"
],
"700 − 100 = 600."
],
[
"An order is placed in week 3 and arrives in week 5. What is the lead time?",
[
"2 weeks",
"3 weeks",
"5 weeks",
"8 weeks"
],
"Lead time runs from the order to the delivery."
],
[
"A factory can make 2,000 units. It makes 1,500. What is its capacity utilization?",
[
"75%",
"133%",
"25%",
"50%"
],
"1,500 ÷ 2,000 × 100 = 75%."
],
[
"A factory makes 1,500 units and 45 are defective. What is the defect rate?",
[
"3%",
"2.25%",
"33%",
"30%"
],
"45 ÷ 1,500 × 100 = 3%. Divide by the units it made."
],
[
"What is the main risk of just-in-time?",
[
"Production stops if a delivery is late",
"Storage costs rise",
"A lot of old stock is wasted",
"More warehouse space is needed"
],
"There is almost no stock to use while you wait."
]
]
},
"bm7": {
"terms": [
[
"budget",
"A financial plan of expected revenue and costs for a future period.",
"予算"
],
[
"variance",
"The difference between a budgeted figure and the actual figure.",
"予算と実際の差"
],
[
"favourable variance",
"A difference that makes profit higher than budgeted.",
"利益に良い差（F）"
],
[
"adverse variance",
"A difference that makes profit lower than budgeted.",
"利益に悪い差（A）"
],
[
"outsourcing",
"Paying another business to carry out an activity.",
"外部に任せること"
]
],
"hints": [
[
"(a)",
"What is a budget?",
"Use these ideas: future, revenue and costs, plan.",
"A budget is a financial plan ..."
],
[
"(b)(i)",
"What is the difference? Is it good or bad?",
"Compare 120 and 108. More revenue is better.",
"120 − 108 = ..."
],
[
"(b)(ii)",
"What is the difference between actual and budgeted profit?",
"Subtract all costs from revenue. Then compare with 30.",
"X = 108 − 44 − 31 − 16 = ..."
],
[
"(c)",
"Compare two totals.",
"Make: fixed costs + variable cost × quantity. Buy: price × quantity.",
"Make: 3,000 + 0.25 × 20,000 = ..."
],
[
"(d)",
"A reason that is not about money.",
"Use “very little storage space”, or say that CC can focus on films.",
"Buying would mean that CC does not need ..."
]
],
"ex": [
[
"bm07-1.webp",
1391,
661
]
],
"fill": [
[
"bm07-2.webp",
1390,
397
]
],
"nb": [
[
"bm07-3.webp",
1390,
962
],
[
"bm07-4.webp",
1390,
163
]
],
"help": [],
"min": 60,
"title": "Budget variances and make or buy",
"goal": "Decide if a difference from the budget is good or bad, and if it is cheaper to make or buy.",
"fills": [
[
"A  Sales revenue",
[
"6 favourable",
"6 adverse"
],
"Is more revenue good or bad for profit?"
],
[
"B  Materials",
[
"4 adverse",
"4 favourable"
],
"Is a higher cost good or bad for profit?"
],
[
"C  Rent",
[
"1 favourable",
"1 adverse"
],
"The cost is lower than the budget."
],
[
"D  Actual profit",
[
"43",
"40",
"52"
],
"86 − 34 − 9"
],
[
"E  Profit variance",
[
"3 favourable",
"3 adverse",
"43 favourable"
],
"Compare 43 with 40."
]
],
"quiz": [
[
"Budgeted wages $20,000, actual wages $17,000. What is the variance?",
[
"$3,000 favourable",
"$3,000 adverse",
"$37,000 favourable",
"$17,000 adverse"
],
"The cost is lower than the budget, so profit is higher."
],
[
"Budgeted revenue $90,000, actual revenue $84,000. What is the variance?",
[
"$6,000 adverse",
"$6,000 favourable",
"$84,000 adverse",
"No variance"
],
"Revenue is lower than the budget, so profit is lower."
],
[
"1,000 units are needed. Make: fixed costs $5,000 and $3 per unit. Buy: $7 per unit. Which is cheaper?",
[
"Buying, by $1,000",
"Making, by $1,000",
"Buying, by $4,000",
"They cost the same"
],
"Make = 5,000 + 3,000 = 8,000. Buy = 7,000."
],
[
"Actual profit is lower than the budget. What kind of variance is this?",
[
"Adverse",
"Favourable",
"Fixed",
"Direct"
],
"Adverse means bad for profit."
],
[
"Which is a reason to make a part yourself, even if buying is cheaper?",
[
"You can control its quality",
"You need less space",
"You need fewer workers",
"You need fewer machines"
],
"The other three are reasons to buy."
]
]
},
"bm8": {
"terms": [
[
"market share",
"The sales of one business as a percentage of total sales in the market.",
"市場占有率"
],
[
"franchise",
"An agreement that lets another business use a company’s name and products in return for payment.",
"フランチャイズ"
],
[
"autocratic leadership",
"A style in which the leader makes decisions alone and expects them to be followed.",
"独裁型リーダーシップ"
],
[
"sources of finance",
"The places or methods from which a business obtains money.",
"資金の調達先"
],
[
"hygiene factors (Herzberg)",
"Things such as pay and working conditions that cause dissatisfaction if they are poor.",
"ないと不満になるもの"
],
[
"motivators (Herzberg)",
"Things such as recognition and growth that make employees want to work well.",
"やる気を生むもの"
]
],
"hints": [
[
"1",
"What is market share?",
"One business’s sales ÷ total market sales × 100",
"The percentage of total ..."
],
[
"2",
"What is a franchise?",
"Who uses whose name, and what do they pay?",
"An agreement in which a franchisor allows ..."
],
[
"3",
"Where did the money to start HB come from?",
"There are two in [1]. One is her own money, one is borrowed. Must it be repaid?",
"Mei used her personal savings of $..."
],
[
"4",
"One good and one bad side of Mei’s style.",
"Name the style (autocratic). Good: “same” and “quickly” in [4]. Bad: how many managers left?",
"Mei has an autocratic style because she ..."
],
[
"5",
"Why social media?",
"Look at the cost, the followers’ ages and the shop locations in [1] and [3].",
"One reason is that social media reaches ..."
],
[
"6",
"Use words from the theory.",
"Motivators include recognition (an award) and growth (promotion). Pay is a hygiene factor.",
"Recognition is a motivator, meaning ... At HB, ..."
]
],
"ex": [
[
"bm08-1.webp",
1390,
690
]
],
"fill": [],
"nb": [
[
"bm08-2.webp",
1390,
1317
],
[
"bm08-3.webp",
1391,
462
]
],
"help": [
[
"bm08-4.webp",
1366,
202
]
],
"min": 75,
"title": "Paper 1 short questions (Section A)",
"goal": "Read a long case study and write short answers that use facts from it.",
"fills": [],
"quiz": [
[
"“Define” is worth 2 marks. What should you write?",
[
"The meaning, plus one detail or example",
"Both sides and a conclusion",
"A calculation",
"Three different points"
],
"One sentence for the meaning, then one more detail."
],
[
"“Explain one reason” is worth 2 marks. What is the second mark for?",
[
"A fact about the business",
"A longer sentence",
"A second reason",
"Good spelling"
],
"One mark explains, and one mark applies it to the business."
],
[
"“Explain one benefit for a gym of a student discount.” Which answer gets 2 marks?",
[
"Lower prices attract students, and a college with 3,000 students is next to the gym",
"It gets more customers",
"A discount is a type of pricing",
"Lower prices can attract students, who do not have much money"
],
"Only this one uses a fact from the case."
],
[
"Which is a motivator in Herzberg’s theory?",
[
"Praise for good work",
"Salary",
"Working conditions",
"Company rules"
],
"The other three are hygiene factors."
],
[
"A leader lets the team vote before every decision. Which style is this?",
[
"Democratic",
"Autocratic",
"Hygiene",
"Franchise"
],
"An autocratic leader decides alone."
]
]
},
"bm9": {
"terms": [],
"hints": [],
"ex": [
[
"bm09-1.webp",
1391,
451
],
[
"bm09-2.webp",
1391,
433
]
],
"fill": [],
"nb": [
[
"bm09-3.webp",
1390,
239
],
[
"bm09-4.webp",
1390,
618
],
[
"bm09-5.webp",
1391,
483
]
],
"help": [
[
"bm09-6.webp",
1390,
718
]
],
"min": 50,
"title": "How to write a 10-mark answer",
"goal": "Make a plan, then write an answer with both sides and a conclusion.",
"fills": [],
"quiz": [
[
"You write only good points in a 10-mark answer. What is the best score you can get?",
[
"About 5 or 6",
"10",
"8 or 9",
"1 or 2"
],
"You need both sides for 7 or more."
],
[
"What is the order of a good paragraph?",
[
"Point, explain, fact, so",
"Fact, fact, fact, so",
"So, point, fact, explain",
"Explain, so, point, fact"
],
"Finish with what it means for the business."
],
[
"Which sentence is the “fact” in a paragraph?",
[
"Sales fell from $4 million to $3 million in 2025",
"Sales are important for every business",
"Therefore, the business should advertise",
"One argument for this is cost"
],
"A fact comes from the case, often with a number."
],
[
"What takes an answer from 8 marks to 9 or 10?",
[
"Saying what the case does not tell us",
"Writing the business name more often",
"Leaving out the conclusion",
"Adding a fifth good point"
],
"Say what is missing and why it would matter."
],
[
"Which is the best conclusion?",
[
"Overall, it should accept, because it needs cash, but only if quality can be checked",
"There are good points and bad points",
"More information is needed",
"In my opinion, it is good"
],
"It gives a decision, a reason and a condition."
]
],
"extra": [
"Open the Hana Bento case study (Day 8)",
[
[
"bm08-2.webp",
1390,
1317
]
]
]
},
"bm10": {
"terms": [
[
"social enterprise",
"A business that aims to improve society or the environment as well as earn revenue.",
"社会的企業"
],
[
"Maslow’s hierarchy of needs",
"A theory that people are motivated by five levels of need, from physiological to self-actualization.",
"欲求の5段階"
],
[
"trade-off",
"Giving up one benefit in order to gain another.",
"一方を取ると他方を失う関係"
],
[
"Ansoff matrix",
"A tool showing four growth strategies based on new or existing products and markets.",
"成⻑の4つの方法"
],
[
"stakeholder",
"A person or group affected by or interested in a business.",
"利害関係者"
]
],
"hints": [
[
"Q1",
"What need of the employees does CC meet?",
"Maslow’s safety needs. Look at the steady wage and health insurance [R1].",
"According to Maslow, employees have safety needs, ..."
],
[
"Q2 finance",
"What is the money problem?",
"Profit: 38, then 21, then −6 [R2]. Each cup costs $7 and 15% are not returned [R2, R3].",
"One financial challenge is falling profit. ..."
],
[
"Q2 operations",
"What is the problem in the daily work?",
"96% capacity, broken machines, three people left [R3]. BrewTown needs clean cups every morning [R5].",
"One operations challenge is that the washing centre ..."
]
],
"ex": [
[
"bm10-1.webp",
1390,
882
],
[
"bm10-2.webp",
1390,
796
]
],
"fill": [],
"nb": [
[
"bm10-3.webp",
1391,
277
],
[
"bm10-4.webp",
1391,
654
]
],
"help": [
[
"bm10-5.webp",
1388,
338
]
],
"min": 75,
"title": "Paper 3: read the resources, answer Q1 and Q2, plan Q3",
"goal": "Organize five resources, write the 2-mark and 6-mark answers, and plan the 17-mark answer.",
"fills": [],
"quiz": [
[
"What makes a business a social enterprise?",
[
"It aims to help people or the environment and also earns revenue",
"It is owned by the government",
"It only collects donations",
"It sells on social media"
],
"It has a social aim, but it still earns money by selling."
],
[
"Which of Maslow’s needs is met by a friendly team?",
[
"Love and belonging",
"Safety",
"Physiological",
"Self-actualization"
],
"Friends and teams are social needs."
],
[
"A café starts to sell cakes to the customers it already has. Which Ansoff strategy is this?",
[
"Product development",
"Market development",
"Market penetration",
"Diversification"
],
"New product, existing market."
],
[
"Which is a trade-off?",
[
"Deliveries are faster, but transport costs rise",
"Sales and profit both rise",
"A competitor closes",
"A new law starts"
],
"You gain one thing and lose another."
],
[
"In a 6-mark “two challenges” answer, how many marks is each challenge worth?",
[
"3",
"1",
"2",
"6"
],
"Name it, explain it, link it to a fact."
]
]
},
"bm11": {
"terms": [],
"hints": [],
"ex": [
[
"bm11-1.webp",
1390,
478
],
[
"bm11-2.webp",
1391,
466
]
],
"fill": [],
"nb": [
[
"bm11-3.webp",
1391,
595
]
],
"help": [
[
"bm11-4.webp",
1390,
744
]
],
"min": 60,
"title": "Paper 3: write the 17-mark answer",
"goal": "Turn yesterday’s plan into an answer that goes year by year.",
"fills": [],
"quiz": [
[
"Which sentence shows a trade-off?",
[
"However, buying the machines would leave less cash for training",
"More information is needed",
"The plan is very good for the business",
"This is shown in Resource 3"
],
"It says what you gain and what you lose."
],
[
"What does criterion D, sequencing, ask for?",
[
"A plan in order of time",
"A long introduction",
"Five resources",
"A drawing"
],
"Go from year 1 to year 5."
],
[
"How do you show that you used a resource?",
[
"Write “(Resource 2)” after a fact from it",
"Copy the whole resource",
"List the numbers 1 to 5 at the end",
"Say that you read it"
],
"Use the fact as a reason, then name the resource."
],
[
"A business has little cash and wants to grow. What should come first in the plan?",
[
"Fix the cash problem",
"Open in three new countries",
"Buy a competitor",
"Pay high dividends"
],
"Growth costs money, so the cash problem comes first."
],
[
"How should you use a tool such as the Ansoff matrix?",
[
"As a reason for one step in the plan",
"Only name it in the introduction",
"Draw it and move on",
"Leave it out of the answer"
],
"Just naming a tool is not enough."
]
],
"extra": [
"Open the resources (Day 10)",
[
[
"bm10-1.webp",
1390,
882
],
[
"bm10-2.webp",
1390,
796
]
]
]
},
"bm12": {
"terms": [
[
"primary market research",
"Collecting new data directly for a specific purpose.",
"自分で集める調査"
],
[
"secondary market research",
"Using data that already exists.",
"すでにあるデータを使う調査"
],
[
"sales forecasting",
"Predicting future sales, often using past data.",
"売上予測"
],
[
"product development",
"Selling new products to existing customers.",
"今の客に新しい商品を売る"
],
[
"market development",
"Selling existing products in new markets.",
"今の商品を新しい市場で売る"
]
],
"hints": [
[
"(a)",
"Research you collect yourself.",
"Use “new” or “first-hand”, and “for a specific purpose”.",
"The collection of new data ..."
],
[
"(b)",
"Good and bad sides of Rob’s survey.",
"Good: he asked real campers. Bad: only 50 people, all at one fair.",
"One advantage is that the people asked ..."
],
[
"(c)(i)",
"What does the table show?",
"Compare the biggest answer with a small one.",
"46% plan to buy a sleeping bag, while only ..."
],
[
"(c)(ii)",
"Why are sales not growing?",
"The tents last over ten years. Only 12% will buy a new one.",
"Because TT’s tents last ..."
],
[
"(d)",
"Which option is better?",
"A: 46% demand, 70% chance of success, loan of only $100,000. B: more profit, faster payback, but a $350,000 loan and a 50% chance.",
"Either choice can get full marks. Use at least four numbers."
]
],
"ex": [
[
"bm12-1.webp",
1391,
358
]
],
"fill": [],
"nb": [
[
"bm12-2.webp",
1390,
662
],
[
"bm12-3.webp",
1390,
1060
]
],
"help": [],
"min": 65,
"title": "Paper 2 Section B, part 1 (marketing and growth)",
"goal": "Collect marks in a 20-mark question by starting with the small parts.",
"fills": [],
"quiz": [
[
"Which is primary market research?",
[
"Interviewing customers in your shop",
"Reading a government report",
"Buying a market report",
"Looking at last year’s sales data"
],
"Primary research collects new data."
],
[
"A survey asks only 20 people. What is the main problem?",
[
"They may not represent all customers",
"It is secondary research",
"It costs too much",
"The data is too old"
],
"A small sample can give the wrong picture."
],
[
"“Comment on the data” is worth 2 marks. What should you write?",
[
"What the numbers show and what it means for the business",
"Only the largest number",
"Every number in the table",
"Your opinion of the table"
],
"One sentence for each mark."
],
[
"A shoe company sells the same shoes in a new country. Which Ansoff strategy is this?",
[
"Market development",
"Product development",
"Diversification",
"Market penetration"
],
"Existing product, new market."
],
[
"A business has $200,000 in cash. A project costs $500,000. How much must it borrow?",
[
"$300,000",
"$700,000",
"$500,000",
"$200,000"
],
"500,000 − 200,000 = 300,000."
]
]
},
"bm13": {
"terms": [
[
"trade union",
"An organization that represents employees and negotiates for them.",
"労働組合"
],
[
"collective bargaining",
"Negotiation between a trade union and an employer about pay and conditions.",
"団体交渉"
],
[
"strike",
"When employees refuse to work in order to put pressure on the employer.",
"ストライキ"
],
[
"conciliation / arbitration",
"A neutral third party helps the two sides agree / makes a decision for them.",
"調停∕仲裁"
],
[
"labour turnover",
"The percentage of employees who leave in a year.",
"離職率"
]
],
"hints": [
[
"(a)",
"A feature of the training people get when they join.",
"When? Who for? What does it teach?",
"Induction training is given to new employees ..."
],
[
"(b)",
"Good and bad sides of the cameras.",
"Good: accidents fell by 30%. Bad: drivers feel watched, and more of them are leaving.",
"One advantage is improved safety. ..."
],
[
"(c)",
"What changed, and what does it mean?",
"Turnover went from 9 to 27, late deliveries from 4 to 11. Are they linked?",
"Labour turnover tripled from ... to ..."
],
[
"(d)",
"The effect of a strike.",
"December is the busiest month. 240 of the 300 drivers are in the union.",
"If drivers strike in December, ..."
],
[
"(e)",
"Talks, or a decision by someone else?",
"Talks: trust may return, but they take time. Arbitration: quick, but one side may be unhappy. Use the 27% turnover too.",
"One good and one bad point for each approach can take you to 7 marks."
]
],
"ex": [
[
"bm13-1.webp",
1391,
692
]
],
"fill": [],
"nb": [
[
"bm13-2.webp",
1390,
231
],
[
"bm13-3.webp",
1390,
1050
]
],
"help": [],
"min": 75,
"title": "Paper 2 Section B, part 2 (people and conflict) and decision trees",
"goal": "Answer a 20-mark question about people, and learn one last type of calculation.",
"fills": [
[
"A  Expected value of the cake",
[
"29,500",
"28,000",
"45,000"
],
"0.7 × 40,000 + 0.3 × 5,000. Add both parts."
],
[
"B  Net expected value",
[
"14,500",
"29,500",
"44,500"
],
"Subtract the cost, $15,000."
],
[
"C  Which one is better?",
[
"Ice cream",
"Cake"
],
"Compare 14,500 with the ice cream in the example."
]
],
"quiz": [
[
"Success (0.5) brings in $80,000 and failure (0.5) brings in $20,000. What is the expected value?",
[
"$50,000",
"$100,000",
"$40,000",
"$60,000"
],
"0.5 × 80,000 + 0.5 × 20,000 = 50,000."
],
[
"The same project costs $35,000. What is the net expected value?",
[
"$15,000",
"$50,000",
"$85,000",
"$35,000"
],
"50,000 − 35,000 = 15,000."
],
[
"What happens in arbitration?",
[
"An independent person makes the decision",
"The two sides vote",
"The workers stop working",
"The manager decides alone"
],
"Both sides must accept the decision."
],
[
"A business has 200 employees and 30 leave in a year. What is the labour turnover?",
[
"15%",
"30%",
"6.7%",
"85%"
],
"30 ÷ 200 × 100 = 15%."
],
[
"A union and an employer talk about pay. What is this called?",
[
"Collective bargaining",
"Induction",
"Outsourcing",
"Arbitration"
],
"The union speaks for all its members."
]
],
"fillNote": "A new cake costs $15,000. Success (0.7) brings in $40,000 and failure (0.3) brings in $5,000. 0.7 × 40,000 + 0.3 × 5,000 = A. Net = A − 15,000 = B."
},
"bm14": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"bm14-1.webp",
1391,
1041
]
],
"help": [],
"min": 95,
"title": "Full Paper 1",
"fills": [],
"quiz": [],
"goal": "Do a full Paper 1 in 90 minutes.",
"limit": 90
},
"bm15": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"bm15-1.webp",
1391,
1087
]
],
"help": [],
"min": 110,
"title": "Full Paper 2",
"fills": [],
"quiz": [],
"goal": "Do a full Paper 2 in 105 minutes.",
"limit": 105
},
"bm16": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"bm16-1.webp",
1391,
1103
]
],
"help": [],
"min": 80,
"title": "Full Paper 3",
"fills": [],
"quiz": [],
"goal": "Do a full Paper 3 in 75 minutes.",
"limit": 75
},
"bm17": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"bm17-1.webp",
1391,
1035
]
],
"help": [],
"min": 140,
"title": "Corrections and a second Paper 3",
"fills": [],
"quiz": [],
"goal": "Correct Days 14 to 16, then do a second Paper 3.",
"limit": 75
},
"bm18": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"bm18-1.webp",
1390,
120
],
[
"bm18-2.webp",
1391,
894
],
[
"bm18-3.webp",
1390,
220
],
[
"bm18-4.webp",
1391,
120
],
[
"bm18-5.webp",
1391,
513
]
],
"help": [],
"min": 60,
"title": "Fix only two weak areas",
"goal": "Choose the two types where you lost the most marks and get them right.",
"fills": [],
"quiz": [],
"mix": 8
},
"ess1": {
"terms": [
[
"system",
"A set of parts that work together, with inputs, outputs, storages and flows.",
"システム"
],
[
"open system",
"A system that exchanges both energy and matter with its surroundings.",
"開放系"
],
[
"closed system",
"A system that exchanges energy, but not matter, with its surroundings.",
"閉鎖系"
],
[
"positive feedback",
"A change that causes more of the same change, so the system moves away from balance.",
"変化がさらに大きくなる"
],
[
"negative feedback",
"A change that causes the opposite change, so the system returns to balance.",
"元に戻ろうとする"
],
[
"tipping point",
"The point after which a system changes quickly to a new state and cannot easily go back.",
"もう戻れない境目"
]
],
"hints": [
[
"(a)",
"What goes into the lake? What goes out?",
"“Matter” means things such as water and soil, not sunlight.",
"One input is ... One output is ..."
],
[
"(b)",
"What makes a system open?",
"Look at the definition in Step 0. You need two words: energy and ...",
"It exchanges both ..."
],
[
"(c)",
"Why does the problem get bigger and bigger?",
"Dead plants → mud → darker water → what happens to the other plants?",
"When plants die, mud is ... This makes the water ... As a result, ..."
],
[
"(d)",
"How does a system go back to normal?",
"Say what negative feedback does, then give an example (hares and lynx).",
"Negative feedback reduces ... For example, ..."
],
[
"(e)",
"What is the meaning, and where is it in the text?",
"One mark for the meaning and one for a fact about the lake. Look at the last sentence.",
"A tipping point is the point after which ... In Lake Miru, ..."
]
],
"ex": [
[
"ess01-1.webp",
1391,
759
]
],
"fill": [
[
"ess01-2.webp",
1391,
341
]
],
"nb": [
[
"ess01-3.webp",
1390,
700
]
],
"help": [],
"min": 35,
"title": "Systems and feedback",
"goal": "Describe an environment as a system, and explain a feedback loop step by step.",
"fills": [
[
"A  Lynx",
[
"up",
"down"
],
"More food means more lynx can live."
],
[
"B  Hares",
[
"down",
"up"
],
"More lynx eat more hares."
],
[
"C  Lynx",
[
"down",
"up"
],
"Fewer hares means less food."
],
[
"D  Type of feedback",
[
"negative",
"positive"
],
"Which feedback brings a system back to balance?"
]
],
"quiz": [
[
"Light and heat pass through a sealed glass jar with a plant inside, but nothing else can get in or out. What is it?",
[
"A closed system",
"An open system",
"Positive feedback",
"A tipping point"
],
"Only energy crosses the boundary. Matter stays inside."
],
[
"Which is an input of matter to a forest?",
[
"Rain",
"Sunlight",
"Heat leaving the forest",
"The wood in its trees"
],
"Rain is matter. Sunlight and heat are energy. The wood is a storage."
],
[
"What does “positive feedback” mean?",
[
"The change gets bigger and bigger",
"The result is good for nature",
"The system returns to balance",
"The system stops changing"
],
"Positive does not mean good."
],
[
"You get hot, you sweat, and your body cools down. What is this?",
[
"Negative feedback",
"Positive feedback",
"A tipping point",
"A closed system"
],
"The change causes the opposite change, so the body returns to balance."
],
[
"Which is an example of passing a tipping point?",
[
"A rainforest quickly becomes grassland and does not recover",
"A pond is warm in summer and cold in winter",
"The number of hares goes up and down around 500",
"A river floods and is normal a week later"
],
"The system is in a new state and cannot easily go back."
]
]
},
"ess2": {
"terms": [
[
"producer",
"An organism that makes its own food, usually by photosynthesis.",
"生産者"
],
[
"consumer",
"An organism that gets energy by eating other organisms.",
"消費者"
],
[
"trophic level",
"The position of an organism in a food chain.",
"栄養段階"
],
[
"respiration",
"The process that releases energy from food. Some energy is lost as heat.",
"呼吸"
],
[
"biomagnification",
"The increase in the concentration of a poison at each higher trophic level.",
"生物濃縮（上ほど濃い）"
],
[
"carrying capacity",
"The largest population that an environment can support for a long time.",
"環境収容力"
],
[
"limiting factor",
"Something that stops a population from growing, such as food, water or space.",
"制限要因"
]
],
"hints": [
[
"(a)",
"Four organisms in a line.",
"Start with the producer. Follow the arrows. Do not turn them round.",
"Mangrove leaves → ..."
],
[
"(b)",
"What percentage of the crab energy is in the otters?",
"Smaller number ÷ larger number × 100",
"720 ÷ 9,000 × 100 = ..."
],
[
"(c)",
"Where does the lost energy go?",
"See Step 1: heat, parts not eaten, faeces. Choose two.",
"Energy is lost as heat because ..."
],
[
"(d)",
"Why is there more poison at the top?",
"The pesticide does not break down in the body. How many shrimp does a small fish eat? And then?",
"The pesticide stays in the body, so ..."
],
[
"(e)",
"Otters eat crabs. What if there are few otters?",
"Fewer enemies → more or fewer crabs?",
"The number of crabs will ..."
],
[
"(f)",
"What stops a population?",
"Use two terms from Step 0: limiting factor and carrying capacity.",
"Crabs need food and space, which are ..."
]
],
"ex": [
[
"ess02-1.webp",
1391,
623
]
],
"fill": [
[
"ess02-2.webp",
1391,
316
]
],
"nb": [
[
"ess02-3.webp",
1391,
1152
]
],
"help": [],
"min": 40,
"title": "Food chains, energy and populations",
"goal": "Draw a food chain, calculate energy transfer, and explain why numbers in nature are limited.",
"fills": [
[
"A  Phytoplankton to zooplankton (%)",
[
"12",
"83",
"1.2"
],
"6,000 ÷ 50,000 × 100"
],
[
"B  The lower number",
[
"6,000",
"50,000",
"540"
],
"Divide by the energy of the food that was eaten."
],
[
"C  Zooplankton to small fish (%)",
[
"9",
"11",
"1.1"
],
"540 ÷ 6,000 × 100"
],
[
"D  Number of trophic levels",
[
"3",
"2",
"4"
],
"Count the organisms."
],
[
"E  Producer",
[
"phytoplankton",
"zooplankton",
"small fish"
],
"It makes its own food."
]
],
"quiz": [
[
"What does the arrow in “Grass → Cow” show?",
[
"Energy goes from the grass to the cow",
"The grass eats the cow",
"The cow makes the grass",
"Heat goes to the grass"
],
"The arrow goes from the food to the eater."
],
[
"Plants contain 8,000 kJ. The insects that eat them contain 640 kJ. What percentage is passed on?",
[
"8%",
"12.5%",
"80%",
"0.8%"
],
"640 ÷ 8,000 × 100 = 8%."
],
[
"Why do most food chains have only four or five levels?",
[
"Too little energy is left at the top",
"There is not enough oxygen",
"Large animals do not eat meat",
"Producers use all the food"
],
"Only about 10% is passed on each time."
],
[
"A poison stays in animals’ bodies. Where is its concentration highest?",
[
"In the top predator",
"In the producer",
"In the primary consumer",
"It is the same everywhere"
],
"This is biomagnification."
],
[
"Birds have enough food, but there are few places for nests. What are the nest places?",
[
"A limiting factor",
"A trophic level",
"A producer",
"Biomagnification"
],
"They stop the population from growing."
]
]
},
"ess3": {
"terms": [
[
"species richness",
"The number of different species in an area.",
"種の数"
],
[
"species evenness",
"How equal the numbers of individuals of each species are.",
"個体数のかたよりの少なさ"
],
[
"Simpson’s diversity index",
"A number that measures both species richness and evenness. A higher number means higher diversity.",
"シンプソンの多様度指数"
],
[
"resilience",
"The ability of an ecosystem to recover after a disturbance.",
"回復力"
],
[
"keystone species",
"A species that has a very large effect on its ecosystem compared with its numbers.",
"生態系を支える種"
],
[
"flagship species",
"A popular species used to get public support and money for conservation.",
"保護の「顔」になる種"
],
[
"habitat fragmentation",
"When a habitat is divided into small, separate pieces.",
"生息地の分断"
]
],
"hints": [
[
"(a)",
"Where are the numbers more equal?",
"Compare 18‒22 with 2‒70.",
"Forest ..."
],
[
"(b)",
"Why is one more diverse?",
"Is richness the same? Which species is dominant in Forest 2? Use numbers.",
"Both forests have five species, but in Forest 2 ..."
],
[
"(c)",
"What happens to one when the other changes?",
"Say the direction, then use numbers. Does the number of species fall quickly at first?",
"As the forest area decreases, ..."
],
[
"(d)",
"Why would people give money for this bird?",
"Link its appearance to public support. Do not write about food chains.",
"Because it is colourful and well known, ..."
],
[
"(e)",
"Why is a forest with few species weak?",
"Think: fewer species → fewer jobs done (pollination, seeds) → slower recovery.",
"When species are lost, there are fewer ..."
],
[
"(f)",
"What is good and bad about national parks?",
"Good: laws stop logging. Bad: poaching, cost, animals leave the park, local people lose land.",
"A national park can stop ... However, ..."
]
],
"ex": [
[
"ess03-1.webp",
1391,
724
]
],
"fill": [
[
"ess03-2.webp",
1391,
187
]
],
"nb": [
[
"ess03-3.webp",
1391,
1100
]
],
"help": [],
"min": 45,
"title": "Biodiversity and conservation",
"goal": "Use data to compare biodiversity, and write a short “Evaluate” answer with both sides.",
"fills": [
[
"A  N",
[
"20",
"3",
"8"
],
"Add all the animals."
],
[
"B  N(N − 1)",
[
"380",
"400",
"360"
],
"20 × 19"
],
[
"C  Sum",
[
"116",
"136",
"20"
],
"56 + 30 + 30"
],
[
"D  Simpson’s index",
[
"3.28",
"0.31",
"3.00"
],
"380 ÷ 116"
]
],
"quiz": [
[
"Which pond has the highest Simpson’s diversity index?",
[
"5 species, 20 of each",
"5 species: 96, 1, 1, 1 and 1",
"2 species: 99 and 1",
"1 species: 100"
],
"It has high richness and high evenness."
],
[
"Which term describes how equal the numbers of each species are?",
[
"Species evenness",
"Species richness",
"Resilience",
"Habitat fragmentation"
],
"Richness only counts the number of species."
],
[
"Sea otters disappear and the whole kelp forest changes. What are the otters?",
[
"A keystone species",
"A flagship species",
"A producer",
"A dominant species"
],
"A few animals have a very large effect."
],
[
"You write three good points and no weak points in “Evaluate [3]”. What is your maximum mark?",
[
"2",
"3",
"1",
"0"
],
"You need both sides for full marks."
],
[
"A new road cuts a forest into two parts. What is this?",
[
"Habitat fragmentation",
"Species evenness",
"Resilience",
"Mitigation"
],
"Animals may not be able to cross from one part to the other."
]
]
},
"ess4": {
"terms": [
[
"greenhouse gas",
"A gas that traps heat in the atmosphere, such as CO or methane. 2",
"温室効果ガス"
],
[
"greenhouse effect",
"The warming that happens when greenhouse gases absorb heat that leaves the Earth.",
"温室効果"
],
[
"albedo",
"How much sunlight a surface reflects. Ice has a high albedo.",
"光の反射率"
],
[
"carbon sink",
"Something that takes in more carbon than it releases, such as a growing forest.",
"炭素の吸収源"
],
[
"anthropogenic",
"Caused by humans.",
"人間が原因の"
],
[
"mitigation",
"Action that reduces the causes of climate change.",
"緩和（原因を減らす）"
],
[
"adaptation",
"Action that reduces the harm from climate change.",
"適応（被害を減らす）"
]
],
"hints": [
[
"(a)",
"What does the line do from start to end?",
"Read the first and last values. Then find the years when the line is flat.",
"Methane increased from about ... ppb in 1985 to ..."
],
[
"(b)",
"Where does methane come from?",
"Think of cows, rice fields, landfills and gas leaks.",
"One activity is ..."
],
[
"(c)",
"Why does melting ice cause more warming?",
"Ice is white, sea water is dark. Ice melts → albedo ... → heat ... → sea ... → ice ...",
"As temperatures rise, sea ice melts and ..."
],
[
"(d)",
"One action for the cause, one for the harm.",
"Mitigation: cut greenhouse gases. Adaptation: protect people from floods.",
"One mitigation strategy is ... so that ..."
],
[
"(e)",
"Why should countries work together?",
"Air has no borders. What can rich countries give? What can countries promise?",
"Climate change is global, so ..."
]
],
"ex": [
[
"ess04-1.webp",
1391,
698
]
],
"fill": [
[
"ess04-2.webp",
1391,
367
]
],
"nb": [
[
"ess04-3.webp",
1391,
983
]
],
"help": [],
"min": 45,
"title": "Climate change",
"goal": "Describe a graph with numbers, and write a 5-mark “Explain” answer as a chain.",
"fills": [
[
"A",
[
"sunlight",
"heat",
"albedo"
],
"What comes from the sun?"
],
[
"B",
[
"heat",
"sunlight",
"albedo"
],
"What does a warm surface give off?"
],
[
"C",
[
"atmosphere",
"sunlight",
"albedo"
],
"Where are the greenhouse gases?"
],
[
"D",
[
"albedo",
"heat",
"atmosphere"
],
"The word for how much light is reflected."
],
[
"E  Solar farms",
[
"mitigation",
"adaptation"
],
"Does it reduce the cause or the harm?"
],
[
"F  Sea walls",
[
"adaptation",
"mitigation"
],
"Does it reduce the cause or the harm?"
]
],
"quiz": [
[
"Which surface has the highest albedo?",
[
"Fresh snow",
"Dark sea water",
"A forest",
"A road"
],
"White surfaces reflect the most sunlight."
],
[
"A city builds a warning system for storms. What is this?",
[
"Adaptation",
"Mitigation",
"A carbon sink",
"Albedo"
],
"It reduces harm. It does not reduce the cause."
],
[
"A country plants a large new forest to take in CO2. What is this?",
[
"Mitigation",
"Adaptation",
"Anthropogenic warming",
"A tipping point"
],
"It reduces the cause of climate change."
],
[
"Which answer to “Describe the trend” is best?",
[
"CO2 rose from 340 ppm in 1980 to 415 ppm in 2020",
"CO2 went up a lot",
"CO2 is bad for the climate",
"CO2 rose because of cars"
],
"Give the direction and numbers. Do not explain."
],
[
"An “Explain” question is worth 5 marks. What should you write?",
[
"Five links in a chain",
"One long sentence",
"Five numbers",
"Two good points and three weak points"
],
"One correct link gives one mark."
]
]
},
"ess5": {
"terms": [
[
"crude birth rate (CBR)",
"The number of births per 1,000 people per year.",
"出生率（千人あたり）"
],
[
"crude death rate (CDR)",
"The number of deaths per 1,000 people per year.",
"死亡率（千人あたり）"
],
[
"natural increase rate (NIR)",
"The growth of a population per year from births and deaths, as a percentage.",
"自然増加率"
],
[
"doubling time",
"The number of years a population needs to become twice as large.",
"2倍になる年数"
],
[
"demographic transition model (DTM)",
"A model that shows how birth and death rates change as a country develops.",
"人口転換モデル"
],
[
"ecological footprint (EF)",
"The area of land and water needed to provide a person’s or a population’s resources and absorb their waste.",
"生活に必要な土地と水の面積"
],
[
"biocapacity",
"The ability of an area to provide resources and absorb waste.",
"自然が支えられる量"
]
],
"hints": [
[
"(a), (b)",
"Which formula in Step 1?",
"(a) Use 21 and 6. (b) Use 3.5, not the answer from (a).",
"(21 − 6) ÷ 10 = ..."
],
[
"(c)",
"What do the birth and death rates do?",
"CBR is falling, CDR is low, and the base is narrower than the bars above it.",
"Stage ..."
],
[
"(d)",
"Why do families have fewer children?",
"Think about education, contraception, jobs for women, children surviving, city life.",
"More women ..., so ..."
],
[
"(e), (f)",
"Two different calculations.",
"(e) Divide by the old value. (f) Divide by the number of years.",
"(2.2 − 1.2) ÷ 1.2; (2.5 − 1.9) ÷ 20"
],
[
"(g)",
"Which is larger in each year?",
"2005: compare 1.2 and 2.5. 2025: compare 2.2 and 1.9. Use “whereas”.",
"In 2005, biocapacity was higher than ..., whereas in 2025 ..."
],
[
"(h)",
"What does “EF is larger than biocapacity” mean?",
"Reserve = 1.9 − 2.2. Is it positive or negative?",
"Its ecological footprint was greater than ..., so ..."
],
[
"(i)",
"How can people use less?",
"Think about energy, food, waste and transport.",
"People could ..., which would reduce ..."
]
],
"ex": [
[
"ess05-1.webp",
1390,
539
],
[
"ess05-2.webp",
1390,
331
]
],
"fill": [
[
"ess05-3.webp",
1391,
270
]
],
"nb": [
[
"ess05-4.webp",
1391,
1201
]
],
"help": [],
"min": 45,
"title": "Population and ecological footprint",
"goal": "Do the five calculations that appear often, and read a population pyramid.",
"fills": [
[
"A  NIR (%)",
[
"1.4",
"14",
"3.4"
],
"14 ÷ 10"
],
[
"B  Doubling time (years)",
[
"50",
"98",
"5"
],
"70 ÷ 1.4"
],
[
"C  Increase in waste",
[
"150",
"250",
"400"
],
"400 − 250"
],
[
"D  Increase (%)",
[
"60",
"37.5",
"150"
],
"Divide by the old value, 250."
],
[
"E  Number of years",
[
"18",
"20",
"23"
],
"2005 to 2023"
],
[
"F  Increase per year",
[
"0.05",
"0.5",
"0.13"
],
"0.9 ÷ 18"
]
],
"quiz": [
[
"CBR is 18 and CDR is 8. What is the natural increase rate?",
[
"1.0%",
"10%",
"2.6%",
"26%"
],
"(18 − 8) ÷ 10 = 1.0."
],
[
"A population grows by 2% per year. What is its doubling time?",
[
"35 years",
"140 years",
"50 years",
"20 years"
],
"70 ÷ 2 = 35."
],
[
"A footprint rises from 25 to 40. What is the percentage increase?",
[
"60%",
"37.5%",
"15%",
"160%"
],
"(40 − 25) ÷ 25 × 100 = 60%."
],
[
"Footprint 3.0, biocapacity 2.0. What does the country have?",
[
"A deficit of 1.0",
"A reserve of 1.0",
"A reserve of 5.0",
"A deficit of 1.5"
],
"2.0 − 3.0 = −1.0. A negative answer is a deficit."
],
[
"Birth rate is high and death rate is falling. Which DTM stage is this?",
[
"Stage 2",
"Stage 1",
"Stage 4",
"Stage 5"
],
"The population grows fast in this stage."
]
]
},
"ess6": {
"terms": [
[
"fossil fuels",
"Coal, oil and natural gas, formed from dead organisms over millions of years.",
"化石燃料"
],
[
"renewable energy",
"Energy from a source that is naturally replaced, such as wind, solar and hydropower.",
"再生可能エネルギー"
],
[
"energy mix",
"The different energy sources that a country uses, and the share of each.",
"エネルギーの構成"
],
[
"energy security",
"Having enough reliable energy at a price that people can pay.",
"エネルギーの安定供給"
],
[
"biomass",
"Plant or animal material used as fuel, such as wood.",
"バイオマス"
],
[
"subsidy",
"Money that a government gives to make something cheaper.",
"補助金"
]
],
"hints": [
[
"(a)",
"Which three are fossil fuels?",
"Add coal, oil and natural gas.",
"35 + 25 + 15 = ..."
],
[
"(b)",
"How are they different?",
"Compare fossil fuels, or hydropower, or wind and solar. Use numbers.",
"Country P uses mostly ..., whereas Country Q ..."
],
[
"(c)",
"What does a dam need?",
"Think about rivers, mountains, rain, and not importing fuel.",
"The country may have ..."
],
[
"(d)",
"What is good and bad about the policy?",
"Good: coal, solar, villages. Weak: petrol, imports, miners. Then give your opinion.",
"One strength is that Country P will ... because ..."
]
],
"ex": [
[
"ess06-1.webp",
1390,
686
]
],
"fill": [
[
"ess06-2.webp",
1391,
294
]
],
"nb": [
[
"ess06-3.webp",
1391,
1104
]
],
"help": [
[
"ess06-4.webp",
1366,
305
]
],
"min": 45,
"title": "Energy, and the 6-mark “Evaluate” question",
"goal": "Read an energy mix chart, then write a 6-mark answer with both sides and a conclusion.",
"fills": [
[
"A  Fossil fuels (%)",
[
"70",
"52",
"30"
],
"Coal + oil + gas."
],
[
"B  Renewables (%)",
[
"30",
"70",
"20"
],
"Hydropower + solar."
],
[
"C  Dams flood villages",
[
"weak point",
"good point"
],
"Is this good for people?"
],
[
"D  Solar farms create jobs",
[
"good point",
"weak point"
],
"Is this good for people?"
],
[
"E  Maximum mark",
[
"5",
"6",
"4"
],
"There is no conclusion."
]
],
"quiz": [
[
"Which is a fossil fuel?",
[
"Natural gas",
"Biomass",
"Hydropower",
"Wind"
],
"Coal, oil and natural gas are fossil fuels."
],
[
"You write 3 good points and 2 weak points in a 6-mark “Evaluate”, but no conclusion. What is your maximum mark?",
[
"5",
"6",
"4",
"3"
],
"The conclusion is worth the last mark."
],
[
"A country imports all its oil from one place. What is at risk?",
[
"Its energy security",
"Its albedo",
"Its biocapacity",
"Its species richness"
],
"The supply could stop or become expensive."
],
[
"Which sentence answers “Distinguish” best?",
[
"Country A uses 60% coal, whereas Country B uses 10%",
"Country A uses a lot of coal",
"Coal is bad for the climate",
"Country B is smaller than Country A"
],
"Mention both countries in the same sentence."
],
[
"Which is a weak point of solar power?",
[
"It makes no electricity at night",
"It will run out soon",
"It releases CO2 when it makes electricity",
"It needs coal"
],
"Batteries or another source are needed."
]
]
},
"ess7": {
"terms": [
[
"water security",
"Having enough safe water at a price that people can pay.",
"水の安定確保"
],
[
"biochemical oxygen demand (BOD)",
"The amount of oxygen that microorganisms need to break down organic matter in water. High BOD means polluted water.",
"生物化学的酸素要求量（高い＝汚い）"
],
[
"eutrophication",
"When extra nutrients enter water and cause algae to grow very fast.",
"富栄養化"
],
[
"decomposition",
"The breaking down of dead material by bacteria and fungi.",
"分解"
],
[
"surface run-off",
"Water that flows over the ground instead of soaking in.",
"地表を流れる水"
],
[
"infiltration",
"When water soaks into the soil.",
"水が土にしみこむこと"
],
[
"point source",
"Pollution that comes from one place that can be identified, such as a pipe.",
"出どころが1か所の汚染"
]
],
"hints": [
[
"(a)",
"When one goes up, what does the other do?",
"Compare the first two rows.",
"As BOD increases, ..."
],
[
"(b)",
"Why can most fish not live there?",
"Sewage → bacteria → oxygen → fish. Use 3.1 or 9.5 from the table.",
"Sewage contains organic matter, which ..."
],
[
"(c)",
"What is special about a pipe?",
"Can you point to the place where the pollution comes from?",
"The pollution comes from ..."
],
[
"(d)",
"How can the city get or keep more water?",
"Look at the case: leaks, rainy months, price of trucks.",
"The city could repair ... to ..."
],
[
"(e)",
"What makes it difficult?",
"Think about money, politics, or climate change.",
"One issue is ..."
],
[
"(f)",
"Why does water reach the river quickly?",
"Look at the last sentence of the case. Use “infiltration” or “run-off”.",
"New roads are impermeable, so ..."
],
[
"(g)",
"What happens to sewage over time?",
"Bacteria finish their work, and clean water mixes in.",
"Over 20 km, the sewage is ..."
]
],
"ex": [
[
"ess07-1.webp",
1391,
615
]
],
"fill": [
[
"ess07-2.webp",
1391,
381
]
],
"nb": [
[
"ess07-3.webp",
1391,
1058
]
],
"help": [],
"min": 45,
"title": "Water: supply, pollution and floods",
"goal": "Explain how pollution kills fish, and suggest ways to improve a city’s water supply.",
"fills": [
[
"A",
[
"bacteria",
"oxygen",
"light"
],
"Living things that decompose waste."
],
[
"B",
[
"oxygen",
"light",
"bacteria"
],
"Fish need it too."
],
[
"C",
[
"infiltration",
"run-off"
],
"Can water soak into concrete?"
],
[
"D",
[
"run-off",
"infiltration"
],
"Water that flows over the ground."
],
[
"E",
[
"light",
"oxygen",
"infiltration"
],
"What do plants need for photosynthesis?"
]
],
"quiz": [
[
"A river has a high BOD. What does this mean?",
[
"There is a lot of organic waste in the water",
"The water is very clean",
"The water has a lot of oxygen",
"There are many species of fish"
],
"Bacteria use a lot of oxygen to break down the waste."
],
[
"Which order is correct for eutrophication?",
[
"Nutrients → algae grow → plants die → oxygen falls",
"Oxygen falls → algae grow → nutrients enter → plants die",
"Algae grow → nutrients enter → oxygen rises → plants die",
"Plants die → oxygen rises → nutrients enter → algae grow"
],
"Decomposition uses up the oxygen, so fish die last."
],
[
"Which is a point source of pollution?",
[
"A pipe from a factory",
"Fertiliser from many farms",
"Rain from all the city streets",
"Smoke from thousands of cars"
],
"You can point to the one place where it comes from."
],
[
"Trees are planted on a hill. What happens to rainwater?",
[
"More infiltration, less run-off",
"Less infiltration, more run-off",
"It stops raining",
"BOD rises"
],
"Roots and soil let the water soak in."
],
[
"What usually kills fish in a polluted lake?",
[
"Low dissolved oxygen",
"Too much light",
"Too much oxygen",
"Cold water"
],
"The key word is oxygen."
]
]
},
"ess8": {
"terms": [
[
"landfill",
"A place where waste is buried in the ground.",
"ごみの埋立地"
],
[
"leachate",
"Polluted liquid that flows out of waste in a landfill.",
"ごみから出る汚水"
],
[
"incineration",
"Burning waste at a high temperature.",
"焼却"
],
[
"composting",
"Letting food and garden waste break down to make fertiliser.",
"堆肥化"
],
[
"circular economy",
"A system in which products are reused, repaired and recycled, so little is thrown away.",
"循環型経済"
]
],
"hints": [
[
"(a)",
"55% of 2,000",
"2,000 × 0.55",
"2,000 × 0.55 = ... tonnes"
],
[
"(b)",
"What harm does an open landfill cause?",
"Use leachate and the river; methane and the climate; wind and litter.",
"Leachate can flow into ..."
],
[
"(c)",
"What is going well, and what is not?",
"Good: compost, schools, bottle collectors. Weak: only 3 of 20 districts, open landfill full in 2029, burning. Then give your opinion.",
"One strength is that food waste is ..., which reduces ..."
]
],
"ex": [
[
"ess08-1.webp",
1390,
631
]
],
"fill": [
[
"ess08-2.webp",
1390,
235
]
],
"nb": [
[
"ess08-3.webp",
1390,
581
]
],
"help": [
[
"ess08-4.webp",
1365,
95
]
],
"min": 30,
"title": "Solid waste",
"goal": "Compare ways to deal with waste, and write your second 6-mark “Evaluate” answer.",
"fills": [
[
"A",
[
"leachate",
"methane",
"compost"
],
"A polluted liquid."
],
[
"B",
[
"methane",
"oxygen",
"leachate"
],
"A greenhouse gas from food waste."
],
[
"C",
[
"circular",
"linear"
],
"Things are used again and again."
]
],
"quiz": [
[
"What is the best first step for waste?",
[
"Reduce it",
"Burn it",
"Recycle it",
"Bury it"
],
"Reduce → reuse → recycle → burn → landfill."
],
[
"Which is a good point of incineration?",
[
"It makes the waste much smaller",
"It is cheap to build",
"It releases no CO2",
"It works only for food waste"
],
"It can also produce electricity."
],
[
"Which waste can you compost?",
[
"Vegetable peel",
"Glass bottles",
"Plastic bags",
"Batteries"
],
"Only food and garden waste break down into fertiliser."
],
[
"Food waste is buried without air. Which gas does it produce?",
[
"Methane",
"Oxygen",
"Ozone",
"Helium"
],
"Methane is a strong greenhouse gas."
],
[
"Which is an example of a circular economy?",
[
"A company makes new shoes from old shoes",
"A company sells cheaper shoes",
"People throw shoes away each year",
"Shoes are burned for energy"
],
"The material is used again and again."
]
]
},
"ess9": {
"terms": [
[
"particulate matter (PM ) 2.5",
"Very small particles in the air that can enter the lungs.",
"微小粒子状物質"
],
[
"temperature inversion",
"When warm air sits above cold air and traps pollution near the ground.",
"気温の逆転"
],
[
"transboundary pollution",
"Pollution that crosses the border between countries.",
"国境を越える汚染"
],
[
"urban heat island effect",
"When a city is warmer than the countryside around it.",
"ヒートアイランド現象"
],
[
"evapotranspiration",
"Water that goes into the air from soil and plants. It cools the air.",
"蒸発散"
],
[
"green infrastructure",
"Parks, street trees, green roofs and wetlands in a city.",
"緑のインフラ"
]
],
"hints": [
[
"(a)",
"How many bars are above the red line?",
"Count carefully. Is May above 15?",
"... months"
],
[
"(b)",
"Why is winter air dirty?",
"Three facts: mountains, stoves, dry winter. Add a reason to each.",
"The city is in a valley, so in winter ..."
],
[
"(c)",
"Four different actions.",
"One for homes, one for motorbikes, one for laws, one for public information. Say what each one does.",
"The city could replace wood stoves with ..., which ..."
],
[
"(d)",
"How much can trees help? What can they not do?",
"Help: shade, evapotranspiration, less concrete. Limits: space, cost, water, time.",
"Trees give shade, so ... However, ..."
]
],
"ex": [
[
"ess09-1.webp",
1391,
912
]
],
"fill": [
[
"ess09-2.webp",
1391,
320
]
],
"nb": [
[
"ess09-3.webp",
1390,
1043
]
],
"help": [],
"min": 45,
"title": "Cities: air pollution and heat",
"goal": "Use monthly data, describe four solutions, and write a 5-mark “Discuss” answer.",
"fills": [
[
"A",
[
"winter",
"wind",
"shade"
],
"Which season has cold, still air?"
],
[
"B",
[
"lid",
"wind",
"shade"
],
"It keeps the smoke in."
],
[
"C",
[
"wind",
"winter",
"lid"
],
"What carries smoke over a border?"
],
[
"D",
[
"shade",
"lid",
"wind"
],
"Why is it cool under a tree?"
],
[
"E",
[
"absorb",
"shade"
],
"Dark colours have a low albedo."
]
],
"quiz": [
[
"What is a temperature inversion?",
[
"Warm air sits above cold air",
"Cold air sits above warm air",
"A city is hotter than its farms",
"Warm air moves to another country"
],
"The warm layer acts like a lid."
],
[
"Why do white roofs keep a city cooler?",
[
"They have a high albedo",
"They absorb more heat",
"They release water",
"They stop the wind"
],
"They reflect more sunlight."
],
[
"Smoke from forest fires in one country reaches the next. What is this?",
[
"Transboundary pollution",
"A point source",
"An urban heat island",
"Leachate"
],
"It crosses a border."
],
[
"What is a safe plan for “Discuss [5]”?",
[
"3 points for one side and 2 for the other",
"5 points for one side",
"1 point for each side",
"Only a conclusion"
],
"One side alone stops at 3 marks."
],
[
"Trees cool the air by giving shade and by what?",
[
"Evapotranspiration",
"Incineration",
"Eutrophication",
"Decomposition"
],
"Water from soil and leaves cools the air."
]
]
},
"ess10": {
"terms": [
[
"environmental impact assessment (EIA)",
"A study of the possible effects of a project on the environment, done before the project starts.",
"環境影響評価"
],
[
"stakeholder",
"A person or group that is affected by a decision or can influence it.",
"利害関係者"
],
[
"externality",
"A cost or benefit that affects people who did not choose it, such as pollution from a factory.",
"外部性"
],
[
"polluter pays principle",
"The idea that the person who causes pollution should pay for the damage.",
"汚染者負担の原則"
],
[
"intrinsic value",
"The value that something has in itself, even if it is not useful to humans.",
"それ自体の価値"
]
],
"hints": [
[
"(a)",
"What is there now?",
"Think about turtles, coral, water quality and fishing. What would you count or measure?",
"The study should record the number of ..."
],
[
"(b)",
"Who causes the damage? How can they pay?",
"Name the payment (tax, fine, fee), then say what it is for.",
"The hotel could pay a ... for ..."
],
[
"(c)",
"Why does the reef matter in itself?",
"Use “intrinsic value” or “future generations”.",
"The reef has ..."
],
[
"(d)",
"Why ask the villagers?",
"Local knowledge, trust, fair decisions, fewer protests, better solutions.",
"Local people know ..., so ..."
]
],
"ex": [
[
"ess10-1.webp",
1391,
613
]
],
"fill": [
[
"ess10-2.webp",
1391,
355
]
],
"nb": [
[
"ess10-3.webp",
1390,
538
]
],
"help": [],
"min": 30,
"title": "EIA and the three HL lenses",
"goal": "Look at one project through law, economics and ethics, and know what an EIA does.",
"fills": [
[
"A  Paying for CO2",
[
"economics",
"law",
"ethics"
],
"It is about money."
],
[
"B  Whales have a right to live",
[
"ethics",
"economics",
"law"
],
"It is about right and wrong."
],
[
"C  Countries agreed on CFCs",
[
"law",
"economics",
"ethics"
],
"It is an agreement with rules."
],
[
"D  Our grandchildren",
[
"ethics",
"law",
"economics"
],
"It is about being fair to future people."
],
[
"E  First stage of an EIA",
[
"baseline",
"mitigation",
"monitoring"
],
"What is there before the project starts?"
]
],
"quiz": [
[
"When is an EIA done?",
[
"Before the project starts",
"After the project ends",
"Only when there is an accident",
"When the company closes"
],
"It helps people decide if and how to build."
],
[
"Which is an externality?",
[
"Factory smoke makes the neighbours sick",
"A factory pays its workers",
"A factory buys a machine",
"A factory sells more goods"
],
"The neighbours pay a cost that they did not choose."
],
[
"Which sentence uses the ethics lens?",
[
"People in the future should also have forests",
"A fine of $5,000 for each tree",
"The law bans hunting",
"Tourism earns $2 million a year"
],
"It is about what is right and for whom."
],
[
"A road is moved away from a bird’s nesting area. Which EIA stage is this?",
[
"Mitigation",
"Baseline study",
"Monitoring",
"Public meeting"
],
"It reduces an impact of the project."
],
[
"Which rule follows the polluter pays principle?",
[
"Factories pay for each tonne of waste they release",
"All families pay the same tax",
"The government cleans every river",
"Tourists get a discount"
],
"The one who causes the damage pays."
]
]
},
"ess11": {
"terms": [
[
"soil erosion",
"The loss of topsoil by wind or water.",
"土壌侵食"
],
[
"salinization",
"When salt builds up in soil, often because of too much irrigation.",
"塩類集積"
],
[
"monoculture",
"Growing only one crop on a large area.",
"単一栽培"
],
[
"crop rotation",
"Growing different crops on the same land in different years.",
"輪作"
],
[
"irrigation",
"Supplying water to crops.",
"かんがい"
],
[
"food security",
"When all people can get enough safe and healthy food at all times.",
"食料の安定確保"
]
],
"hints": [
[
"(a)",
"What damage does farming do?",
"Use one for each: forest, soil, water, air.",
"Forests are cleared for fields, so ..."
],
[
"(b)",
"Why is it hard to grow more food without harm?",
"Money: new methods cost more. Law: weak rules. Land: little left. People: more meat. Technology: not for all. Nature: drought. Time: soil recovers slowly.",
"One challenge is that ... because ..."
]
],
"ex": [
[
"ess11-1.webp",
1391,
498
]
],
"fill": [],
"nb": [
[
"ess11-2.webp",
1390,
787
],
[
"ess11-3.webp",
1391,
329
]
],
"help": [
[
"ess11-4.webp",
1366,
254
]
],
"min": 45,
"title": "Food and soil; Section B, parts (a) and (b)",
"goal": "Write four and seven different points without repeating yourself.",
"fills": [],
"quiz": [
[
"What often causes salinization?",
[
"Too much irrigation",
"Crop rotation",
"Planting trees",
"Cover crops"
],
"Water evaporates and leaves salt in the soil."
],
[
"What is a risk of monoculture?",
[
"One pest can destroy the whole crop",
"The soil gets too many nutrients",
"There are too many species",
"It needs no fertiliser"
],
"All the plants are the same."
],
[
"Section B (b) is worth 7 marks. What should you write?",
[
"Seven different points, each with a reason",
"One point explained in seven ways",
"Seven examples only",
"Three points and a conclusion"
],
"One different point with a reason gives one mark."
],
[
"Which pair is two different points?",
[
"Machines are expensive. Rules are weak.",
"Machines are expensive. Machines cost a lot.",
"Farmers are poor. Farmers have little money.",
"It is dry. There is little rain."
],
"The others say the same thing twice."
],
[
"How do cover crops protect soil?",
[
"Their roots hold it, so less is washed away",
"They add salt",
"They make the hill steeper",
"They stop the rain"
],
"Bare soil is lost easily."
]
]
},
"ess12": {
"terms": [
[
"trade-off",
"A situation in which you gain one thing but lose another.",
"トレードオフ（両立しない関係）"
],
[
"stewardship",
"The idea that humans have a duty to take care of the planet.",
"自然を守る責任"
],
[
"sustainable development",
"Development that meets the needs of people today without harming future generations.",
"持続可能な発展"
],
[
"plant-based diet",
"A diet made mostly of food from plants.",
"植物中心の食事"
]
],
"hints": [],
"ex": [
[
"ess12-1.webp",
1391,
692
],
[
"ess12-2.webp",
1390,
526
]
],
"fill": [],
"nb": [
[
"ess12-3.webp",
1391,
765
],
[
"ess12-4.webp",
1390,
423
]
],
"help": [
[
"ess12-5.webp",
1390,
1031
]
],
"min": 40,
"title": "Section B, part (c): the 9-mark answer",
"goal": "Write a balanced essay with a real example, one HL lens and a clear conclusion.",
"fills": [],
"quiz": [
[
"Which example fits the law lens best?",
[
"The Montreal Protocol (1987)",
"A higher price for meat",
"A family that recycles",
"A drought in one region"
],
"It is an agreement with rules on CFCs."
],
[
"Costa Rica pays landowners to keep their forests. Which lens fits best?",
[
"Economics",
"Law",
"Ethics",
"None of them"
],
"It uses money to protect nature."
],
[
"Which conclusion answers “to what extent”?",
[
"It can help to a large extent, but only if healthy food is cheap",
"There are many good points",
"I agree with the question",
"More research is needed"
],
"It gives a size and a condition."
],
[
"What do you need for 7 to 9 marks?",
[
"Both sides, explained examples and a conclusion",
"Ten short points",
"Only good points",
"A list of terms"
],
"A few points explained well are better than many short ones."
],
[
"“Humans have a duty to take care of the planet.” Which term is this?",
[
"Stewardship",
"Trade-off",
"Externality",
"Monoculture"
],
"It is a useful word for the ethics lens."
]
]
},
"ess13": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"ess13-1.webp",
1391,
1063
]
],
"help": [],
"min": 40,
"title": "Timed practice: Paper 2, Questions 1 and 2",
"fills": [],
"quiz": [],
"goal": "Do Questions 1 and 2 in 36 minutes.",
"limit": 36
},
"ess14": {
"terms": [
[
"biome",
"A large group of ecosystems with a similar climate, such as desert or tundra.",
"バイオーム（生物群系）"
],
[
"precipitation",
"Water that falls from the sky, such as rain or snow.",
"降水"
],
[
"altitude",
"Height above sea level.",
"標高"
]
],
"hints": [
[
"(a)",
"Which row in the table fits?",
"Is it hot all year? Is there a dry month?",
"The biome is ..."
],
[
"(b)",
"How do you know?",
"One point about the line, one about the bars. Use numbers.",
"The temperature stays between ..."
],
[
"(c)",
"What happens to a cold biome when it gets warmer?",
"Which plants could now grow there? Would the tundra get larger or smaller?",
"Trees could grow further ..., so ..."
]
],
"ex": [
[
"ess14-1.webp",
1391,
496
]
],
"fill": [
[
"ess14-2.webp",
1391,
173
]
],
"nb": [
[
"ess14-3.webp",
1390,
706
]
],
"help": [],
"min": 20,
"title": "Climate graphs and biomes (short day)",
"goal": "Read a climate graph and name the biome.",
"fills": [
[
"A  Biome",
[
"hot desert",
"tundra",
"temperate forest"
],
"It is very hot and almost dry."
],
[
"B  Unit for rain",
[
"mm",
"°C",
"days"
],
"Look at the table."
]
],
"quiz": [
[
"It is very cold and dry, with a short summer. Which biome is it?",
[
"Tundra",
"Hot desert",
"Tropical rainforest",
"Temperate forest"
],
"Most of its precipitation is snow."
],
[
"What do the bars in a climate graph show?",
[
"Precipitation",
"Temperature",
"Altitude",
"Wind"
],
"The line shows the temperature."
],
[
"The climate becomes warmer. Where does a mountain forest move?",
[
"Up the mountain",
"Down the mountain",
"Towards the equator",
"It does not move"
],
"It moves to stay in the same temperature."
],
[
"It is about 27 °C and very wet in every month. Which biome is it?",
[
"Tropical rainforest",
"Hot desert",
"Tundra",
"Temperate forest"
],
"Hot and wet all year."
]
]
},
"ess15": {
"terms": [
[
"open system",
"A system that exchanges both energy and matter with its surroundings.",
"開放系"
],
[
"positive feedback",
"A change that causes more of the same change, so the system moves away from balance.",
"変化がさらに大きくなる"
],
[
"carrying capacity",
"The largest population that an environment can support for a long time.",
"環境収容力"
],
[
"biomagnification",
"The increase in the concentration of a poison at each higher trophic level.",
"生物濃縮（上ほど濃い）"
],
[
"species richness",
"The number of different species in an area.",
"種の数"
],
[
"flagship species",
"A popular species used to get public support and money for conservation.",
"保護の「顔」になる種"
],
[
"albedo",
"How much sunlight a surface reflects. Ice has a high albedo.",
"光の反射率"
],
[
"mitigation",
"Action that reduces the causes of climate change.",
"緩和（原因を減らす）"
],
[
"doubling time",
"The number of years a population needs to become twice as large.",
"2倍になる年数"
],
[
"biocapacity",
"The ability of an area to provide resources and absorb waste.",
"自然が支えられる量"
],
[
"energy security",
"Having enough reliable energy at a price that people can pay.",
"エネルギーの安定供給"
],
[
"biochemical oxygen demand (BOD)",
"The amount of oxygen that microorganisms need to break down organic matter in water. High BOD means polluted water.",
"生物化学的酸素要求量（高い＝汚い）"
],
[
"eutrophication",
"When extra nutrients enter water and cause algae to grow very fast.",
"富栄養化"
],
[
"leachate",
"Polluted liquid that flows out of waste in a landfill.",
"ごみから出る汚水"
],
[
"temperature inversion",
"When warm air sits above cold air and traps pollution near the ground.",
"気温の逆転"
],
[
"environmental impact assessment (EIA)",
"A study of the possible effects of a project on the environment, done before the project starts.",
"環境影響評価"
],
[
"externality",
"A cost or benefit that affects people who did not choose it, such as pollution from a factory.",
"外部性"
],
[
"intrinsic value",
"The value that something has in itself, even if it is not useful to humans.",
"それ自体の価値"
],
[
"salinization",
"When salt builds up in soil, often because of too much irrigation.",
"塩類集積"
],
[
"trade-off",
"A situation in which you gain one thing but lose another.",
"トレードオフ（両立しない関係）"
]
],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"ess15-1.webp",
1390,
1115
]
],
"help": [],
"min": 15,
"title": "Key term test (short day)",
"goal": "Write 20 key terms in English from their meanings.",
"fills": [],
"quiz": []
},
"ess16": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"ess16-1.webp",
1391,
1126
]
],
"help": [],
"min": 42,
"title": "Timed practice: Paper 2, Questions 3 and 4",
"fills": [],
"quiz": [],
"goal": "Do Questions 3 and 4 in 39 minutes.",
"limit": 39
},
"ess17": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"ess17-1.webp",
1390,
118
],
[
"ess17-2.webp",
1390,
827
],
[
"ess17-3.webp",
1391,
113
]
],
"help": [],
"min": 15,
"title": "Corrections (short day)",
"goal": "Fix the mistakes that cost you the most marks.",
"fills": [],
"quiz": []
},
"ess18": {
"terms": [],
"hints": [],
"ex": [],
"fill": [],
"nb": [
[
"ess18-1.webp",
1391,
1285
],
[
"ess18-2.webp",
1391,
1728
],
[
"ess18-3.webp",
1372,
1348
]
],
"help": [
[
"ess18-4.webp",
1390,
539
]
],
"min": 45,
"title": "Short Paper 1 with a resource booklet",
"goal": "Answer 26 marks in 45 minutes.",
"fills": [],
"quiz": [],
"mix": 8,
"limit": 45
}
};
