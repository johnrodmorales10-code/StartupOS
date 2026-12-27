// Content is local and editable. Each record becomes a searchable library entry.
const collections = [
 {id:'dictionary',name:'Business Dictionary',icon:'book',color:'violet',desc:'Clear definitions of business terms with examples.'},
 {id:'roadmaps',name:'Learning Roadmaps',icon:'route',color:'blue',desc:'Step-by-step paths from business idea to launch.'},
 {id:'careers',name:'Career Paths',icon:'brief',color:'green',desc:'Explore roles, skills and career opportunities.'},
 {id:'cases',name:'Business Case Studies',icon:'building',color:'orange',desc:'Study real companies and their decisions.'},
 {id:'mistakes',name:'Common Mistakes',icon:'alert',color:'pink',desc:'Recognize risks and learn how to avoid them.'},
 {id:'tools',name:'Tools & Templates',icon:'tools',color:'teal',desc:'Use practical planners, checklists and calculators.'}
];
const terms = `
Revenue|Finance|Money earned from sales before expenses.|A shop sells 100 notebooks at $5 each, earning $500 in revenue.
Profit|Finance|The amount left after subtracting expenses from revenue.|With $500 in revenue and $350 in expenses, profit is $150.
Cash flow|Finance|The movement of cash into and out of a business.|A customer pays an invoice today while rent is paid tomorrow.
Capital|Finance|Resources used to start or operate a business.|An owner invests savings to buy equipment.
Equity|Finance|An ownership interest or the residual value of assets after liabilities.|A founder owns 60% of a company.
Asset|Accounting|A resource controlled by a business that has economic value.|A delivery van is an asset.
Liability|Accounting|An obligation the business owes to another party.|An unpaid supplier invoice is a liability.
Balance sheet|Accounting|A statement showing assets, liabilities and equity at a point in time.|A business lists its cash, equipment and debts on December 31.
Income statement|Accounting|A report of revenue and expenses over a period.|A monthly income statement shows whether the shop made a profit.
Gross profit|Accounting|Revenue minus the direct cost of goods sold.|Sales of $1,000 less $600 in product costs leave $400.
Net profit|Accounting|Earnings remaining after all applicable expenses and taxes.|After wages and other costs, the business keeps $90.
Accounts receivable|Accounting|Money customers owe for goods or services already provided.|A client owes $300 on a 30-day invoice.
Accounts payable|Accounting|Money owed to suppliers for purchases made on credit.|A café owes its coffee supplier $200.
Depreciation|Accounting|The allocation of a tangible asset's cost over its useful life.|A business spreads the cost of a machine over several years.
Working capital|Finance|Current assets minus current liabilities.|A firm with $8,000 of current assets and $5,000 of current liabilities has $3,000.
Break-even point|Finance|The sales volume at which total revenue equals total cost.|A stall must sell 80 items to cover its costs.
Return on investment|Finance|A measure of gain relative to the cost of an investment.|A $20 gain on a $100 investment is a 20% return.
Burn rate|Finance|The rate at which a company spends cash, often measured monthly.|A startup spends $6,000 more than it receives each month.
Runway|Finance|The time available before cash runs out at an assumed spending rate.|With $24,000 cash and $6,000 monthly net burn, runway is about four months.
Budget|Finance|A plan for expected income and spending over a period.|A café allocates funds for wages, rent and supplies.
Fixed cost|Finance|A cost that stays relatively constant as output changes within a range.|Monthly rent remains the same whether sales rise or fall.
Variable cost|Finance|A cost that changes with the amount produced or sold.|Packaging costs rise as more orders ship.
Contribution margin|Finance|Selling price minus variable cost per unit.|A $12 item with $7 variable cost contributes $5 toward fixed costs and profit.
Interest|Finance|The price paid for borrowing money or earned on savings.|A loan charges interest on its outstanding balance.
Valuation|Finance|An estimate of a company's worth.|Investors negotiate a valuation before buying shares.
Seed funding|Startups|Early funding used to develop and test a business idea.|A startup uses seed money to build a prototype.
Bootstrapping|Startups|Building a business using personal funds or business revenue.|A founder pays for early tools from customer sales.
Angel investor|Startups|An individual who invests their own money in early businesses.|An experienced founder funds a new software venture.
Venture capital|Startups|Investment in high-growth companies, commonly in exchange for equity.|A venture fund invests in a growing technology company.
Minimum viable product|Startups|A simple product version designed to test important assumptions with users.|A booking startup tests a basic reservation form.
Product-market fit|Startups|A situation where a product meets strong demand in a defined market.|Customers return regularly and recommend the product.
Pivot|Startups|A significant change in strategy based on learning.|A meal app shifts from office lunches to school catering.
Business model|Startups|The way an organization creates, delivers and earns value.|A software service charges a monthly subscription.
Value proposition|Marketing|A clear explanation of the benefit offered to a customer.|A repair service promises same-day screen replacement.
Target market|Marketing|The group of customers a business intends to serve.|A tutoring service focuses on secondary school students.
Market segmentation|Marketing|Dividing a market into groups with shared needs or characteristics.|A shop separates hobby buyers from professional buyers.
Brand identity|Marketing|The visual and verbal elements used to represent a brand.|A company uses consistent colors, logo and tone.
Brand awareness|Marketing|How familiar an audience is with a brand.|A survey asks shoppers which brands they recognize.
Conversion rate|Marketing|The share of visitors or leads who complete a desired action.|Ten purchases from 200 visits give a 5% purchase conversion rate.
Customer acquisition cost|Marketing|Sales and marketing spending divided by new customers acquired in a period.|Spending $1,000 to acquire 20 customers gives a $50 cost per customer.
Customer lifetime value|Marketing|An estimate of the value a customer brings over the relationship.|A subscription service estimates value from retention and margin.
Churn|Marketing|The share of customers who stop using a service during a period.|Five departures among 100 starting subscribers represent 5% churn.
Lead|Sales|A person or organization that may become a customer.|A visitor requests a product brochure.
Sales pipeline|Sales|A view of potential deals at different sales stages.|A team tracks discovery calls, proposals and signed contracts.
Negotiation|Sales|A discussion aimed at reaching an agreement.|A buyer and supplier agree on delivery terms.
Upselling|Sales|Offering a higher-value version of a product.|A seller offers a larger storage plan.
Cross-selling|Sales|Offering a related product alongside a purchase.|A camera shop suggests a memory card.
Retention|Operations|The ability to keep customers over time.|A service tracks how many subscribers renew.
Inventory|Operations|Goods and materials held for sale or production.|A retailer counts the shoes in its stockroom.
Supply chain|Operations|The network involved in sourcing, making and delivering products.|A bakery coordinates farmers, millers and delivery services.
Lead time|Operations|The time between initiating an order and receiving or completing it.|A supplier delivers packaging seven days after ordering.
Quality control|Operations|Checking that outputs meet defined standards.|A team inspects finished products for defects.
Procurement|Operations|The process of obtaining goods and services for an organization.|A school compares suppliers for new computers.
Outsourcing|Operations|Hiring an external organization to perform work.|A small firm contracts a payroll provider.
Stakeholder|Management|A person or group affected by or able to affect a business.|Employees, customers and owners are stakeholders.
Delegation|Management|Assigning responsibility and authority for a task to another person.|A manager asks a teammate to organize a product demo.
Key performance indicator|Management|A measurable value used to track progress toward an objective.|A support team measures the share of tickets resolved on time.
Business strategy|Management|A plan for achieving long-term goals and competing effectively.|A café chooses to focus on quick service for commuters.
SWOT analysis|Management|A review of strengths, weaknesses, opportunities and threats.|A shop lists strong service and nearby competition.
Risk management|Management|Identifying, assessing and responding to uncertainty.|A firm prepares a backup supplier for a critical part.
Opportunity cost|Economics|The value of the best alternative forgone when making a choice.|Using a room for storage prevents renting it to a tenant.
Inflation|Economics|A sustained increase in the general price level over time.|A basket of goods costs more than it did a year earlier.
Supply and demand|Economics|The relationship between goods offered and goods buyers want at different prices.|A poor harvest can reduce supply and raise prices.
Economies of scale|Economics|Lower average costs as production grows under certain conditions.|A factory spreads equipment costs across more units.
E-commerce|Technology|Buying and selling goods or services through electronic networks.|A merchant sells handmade products online.
Payment gateway|Technology|A service that helps securely transmit payment details for authorization.|An online store uses a gateway at checkout.
Automation|Technology|Using technology to perform tasks with less manual effort.|A system sends an order confirmation automatically.
Customer relationship management|Technology|Practices and tools for managing interactions with customers.|A team records client conversations in a CRM system.
Data privacy|Technology|Principles and practices for handling personal information responsibly.|A shop collects only the customer details needed for delivery.
Intellectual property|Law basics|Creations of the mind that may be protected by legal rights.|A business considers protection for its logo or invention.
Trademark|Law basics|A sign used to distinguish the source of goods or services, subject to applicable law.|A brand may register its distinctive name.
Contract|Law basics|An agreement that can create enforceable obligations.|A supplier and buyer agree on delivery and payment terms.
Sole proprietorship|Law basics|A business owned by one person, with legal treatment depending on jurisdiction.|An independent seller operates under a sole-owner structure.
`;
const glossary = terms.trim().split('\n').map(line=>{const [title,category,summary,example]=line.split('|');return {title,category,summary,example,section:'dictionary'}});
const plans = `
Validate a business idea|Startups|Test whether a real customer problem exists.|Describe the problem and the people who face it.|Interview potential customers without pitching a solution.|Test a small prototype and record what people do.|Review evidence and revise your assumptions.
Write a business plan|Startups|Turn an idea into a practical operating plan.|Describe the customer and your offer.|Research competitors and pricing.|Estimate startup costs and monthly cash needs.|Write milestones and review them with a mentor.
Build a marketing plan|Marketing|Choose a clear audience and measurable outreach plan.|Define one customer segment.|Identify where that audience looks for solutions.|Choose a message and one channel to test.|Track results and adjust your message.
Understand business finances|Finance|Learn to read basic financial statements.|Separate revenue, costs and profit.|Prepare a simple income statement.|Track cash coming in and going out.|Review the balance sheet and identify obligations.
Launch an online store|E-commerce|Plan a small, reliable online retail launch.|Choose a product and confirm supply.|Calculate shipping, fees and expected margin.|Prepare clear product pages and return policies.|Test checkout and fulfillment before launch.
Price a product|Finance|Set a price informed by costs and customer value.|Calculate variable and fixed costs.|Research competing offers.|Test prices with a small audience.|Review margin and customer feedback.
Build a sales process|Sales|Organize a repeatable path from lead to customer.|Define a qualified lead.|Map discovery, proposal and decision stages.|Create a clear proposal and follow-up schedule.|Review conversion rates and improve weak stages.
Manage a small team|Management|Create a healthy routine for coordinating work.|Set clear goals and responsibilities.|Agree on communication practices.|Hold regular feedback conversations.|Review progress and remove obstacles.
Create a cash flow forecast|Finance|Anticipate when cash may be tight.|List expected receipts by week.|List payments and their due dates.|Calculate the running cash balance.|Plan for delays and review forecasts regularly.
Research a market|Marketing|Gather evidence about customers and competitors.|Write a specific research question.|Review public market information.|Interview people in the target group.|Summarize findings and limitations.
Build a brand identity|Marketing|Create a consistent identity for your business.|Define the audience and brand values.|Write a short positioning statement.|Choose readable colors and typography.|Document usage rules and test recognition.
Improve operations|Operations|Find and improve a bottleneck in daily work.|Map the steps from request to delivery.|Measure waiting time and rework.|Test one small process improvement.|Compare results and document the better process.
Explore business careers|Careers|Choose a business role to investigate.|List activities you enjoy and skills you have.|Read job descriptions for three roles.|Try a small project in one role.|Ask a professional about their work and learning path.
Build an ethical business|Management|Make responsible decisions part of everyday work.|Identify people affected by your business.|Set clear standards for privacy and fair treatment.|Create a way to raise concerns.|Review outcomes and improve policies.
Plan a product launch|Startups|Prepare for a measured first release.|Define the initial audience and goal.|Test the product with a small group.|Prepare support and feedback channels.|Launch in stages and review results.
`;
const guides = plans.trim().split('\n').map(line=>{const [title,category,summary,...steps]=line.split('|');return {title,category,summary,steps,section:'roadmaps'}});
const careerRows = `
Business analyst|Analyze business needs and recommend improvements.|Process mapping, data analysis, communication|Map a local shop's order process and propose improvements.
Accountant|Prepare and review financial records.|Accounting principles, spreadsheets, attention to detail|Create a sample monthly income statement.
Marketing specialist|Plan campaigns to reach a target audience.|Research, writing, analytics|Design a small campaign and define success metrics.
Financial analyst|Evaluate financial information to support decisions.|Spreadsheets, financial modeling, research|Compare two hypothetical companies using public reports.
Product manager|Coordinate product goals and prioritize customer needs.|Research, prioritization, communication|Write a product brief for a student planning app.
Sales representative|Understand customer needs and explain suitable offers.|Listening, negotiation, organization|Practice a discovery conversation about a fictional service.
Operations manager|Coordinate people and processes to deliver goods or services.|Planning, quality control, problem solving|Map a delivery process and identify delays.
Entrepreneur|Develop and test a business opportunity.|Customer research, budgeting, resilience|Interview potential users about a small business idea.
Project manager|Plan and coordinate work toward a defined outcome.|Scheduling, communication, risk planning|Create a project schedule for a community event.
Human resources specialist|Support recruitment and employee processes.|Communication, organization, policy awareness|Draft a fair interview rubric for a sample role.
Supply chain analyst|Study the movement of materials and products.|Data analysis, logistics, forecasting|Compare delivery times from sample suppliers.
Business development specialist|Identify partnerships and growth opportunities.|Research, negotiation, relationship building|Prepare a partnership proposal for two fictional firms.
Bookkeeper|Maintain day-to-day financial records.|Record keeping, spreadsheets, reconciliation|Reconcile a sample bank statement.
Brand strategist|Shape how a brand is positioned and understood.|Research, writing, creative planning|Write a brand positioning brief.
E-commerce manager|Coordinate online store operations.|Merchandising, analytics, customer service|Plan a product page and fulfillment checklist.
Market researcher|Investigate customer behavior and market conditions.|Survey design, statistics, interviewing|Design a short customer survey and identify its limitations.
Procurement specialist|Source goods and evaluate suppliers.|Negotiation, cost analysis, organization|Build a supplier comparison sheet.
Customer success manager|Help customers get value from a service.|Communication, training, problem solving|Create an onboarding plan for a fictional client.
Business intelligence analyst|Turn data into reports for business decisions.|SQL, visualization, data cleaning|Build a dashboard from a public sample dataset.
Compliance specialist|Help an organization follow applicable rules and policies.|Research, documentation, risk awareness|Create a sample policy review checklist.
`;
const careers=careerRows.trim().split('\n').map(line=>{const [title,summary,skills,project]=line.split('|');return {title,summary,category:'Business careers',section:'careers',skills,example:project}});
const extras = [
 ['cases','Netflix and subscription strategy','Media','Netflix shifted from DVD rentals toward streaming, changing how it delivered entertainment.','Study how distribution costs, content rights and customer retention shape a subscription model.'],
 ['cases','IKEA and flat-pack furniture','Retail','IKEA uses flat-pack designs for many products, shifting some assembly to customers.','Consider how packaging, transport and assembly affect the overall cost and customer experience.'],
 ['cases','Toyota and lean operations','Operations','Toyota developed production practices focused on flow, quality and continuous improvement.','Look at how teams identify waste and solve problems at the source.'],
 ['cases','Airbnb and marketplace trust','Technology','Airbnb connects hosts and guests through an online marketplace.','Examine how reviews and safety processes can help strangers make decisions.'],
 ['cases','Spotify and freemium','Media','Spotify offers a free ad-supported tier and paid subscriptions.','Consider the trade-offs between attracting listeners and converting them to paying customers.'],
 ['cases','Costco and membership retail','Retail','Costco uses a membership model alongside retail sales.','Explore how membership fees and product selection affect its economics.'],
 ['cases','Stripe and developer products','Technology','Stripe provides payment tools that businesses can integrate into their products.','Consider how documentation and integration experience influence adoption.'],
 ['cases','Patagonia and brand values','Retail','Patagonia has made environmental commitments central to its public brand.','Evaluate how operational choices can support or challenge a stated brand promise.'],
 ['mistakes','Ignoring cash flow','Finance','A profitable business can still struggle to pay bills when receipts arrive late.','Forecast cash weekly and track overdue invoices.'],
 ['mistakes','Building before researching','Startups','A product may solve a problem customers do not prioritize.','Interview potential customers and test a small prototype first.'],
 ['mistakes','Underpricing products','Finance','A price that excludes important costs can erode margins.','Calculate total costs and review margins before setting prices.'],
 ['mistakes','Trying to reach everyone','Marketing','A broad audience can make messaging unclear.','Choose a specific segment and test messages with that group.'],
 ['mistakes','Skipping written agreements','Operations','Unclear expectations can cause disputes over work and payment.','Document agreed responsibilities and seek local legal advice when needed.'],
 ['mistakes','Ignoring customer feedback','Management','Repeated complaints can reveal a fixable problem.','Record feedback, look for patterns and test improvements.'],
 ['mistakes','Relying on one supplier','Operations','A disruption at a single supplier can interrupt delivery.','Identify alternatives and maintain appropriate backup plans.'],
 ['mistakes','Mixing personal and business records','Accounting','Mixed records make it harder to understand business finances.','Keep clear records and ask a qualified accountant about suitable accounts.'],
 ['mistakes','Collecting unnecessary data','Technology','Extra personal data increases privacy responsibilities and risk.','Collect only what is needed and set retention limits.'],
 ['mistakes','Scaling too early','Startups','Rapid expansion can magnify problems in an untested model.','Validate demand and operational capacity before increasing spending.'],
 ['tools','Business idea worksheet','Planning','Describe the customer, problem, proposed offer and evidence for demand.','Fill in: Customer / Problem / Current alternatives / Proposed solution / Test / Result.'],
 ['tools','Monthly budget template','Finance','Plan expected receipts and expenses for a month.','Fill in: Opening cash / Expected receipts / Rent / Wages / Supplies / Other costs / Closing cash.'],
 ['tools','Competitor comparison','Marketing','Compare alternatives customers may choose.','Fill in: Competitor / Audience / Offer / Price / Strengths / Gaps / Source date.'],
 ['tools','Break-even calculator','Finance','Estimate units needed to cover fixed costs using a positive contribution margin.','Formula: fixed costs ÷ (price per unit − variable cost per unit). Round up to a whole unit.'],
 ['tools','Customer interview checklist','Research','Prepare neutral questions for a discovery interview.','Ask about the last time the problem occurred, current alternatives, costs and unmet needs.'],
 ['tools','Project brief template','Planning','Define a project before assigning work.','Fill in: Goal / Audience / Scope / Owner / Deadline / Risks / Success measure.'],
 ['tools','Supplier evaluation sheet','Operations','Compare potential suppliers using consistent criteria.','Fill in: Supplier / Unit cost / Lead time / Quality evidence / Reliability / Terms.'],
 ['tools','Risk register','Management','Record risks and planned responses.','Fill in: Risk / Likelihood / Impact / Owner / Response / Review date.'],
 ['tools','Career exploration worksheet','Careers','Compare roles against your interests and skills.','Fill in: Role / Typical tasks / Required skills / Skills to practice / Sample project.']
];
const other = extras.map(([section,title,category,summary,example])=>({section,title,category,summary,example}));
const library = [...glossary,...guides,...careers,...other].map((item,i)=>({...item,id:'entry-'+(i+1)}));
