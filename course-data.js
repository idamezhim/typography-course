// 30-Day Typography Course Data with Annotated Examples
const courseData = [
    // WEEK 1: FUNDAMENTALS
    {
        day: 1,
        title: "What is Typography?",
        category: "Fundamentals",
        duration: "30 min",
        lesson: `
            <p>Typography is the art and technique of arranging type to make written language legible, readable, and visually appealing. In UI design, typography is not just about choosing fonts—it's about creating a visual hierarchy, establishing brand personality, and ensuring users can effortlessly consume content.</p>
            <h3>Why Typography Matters in UI</h3>
            <p>Studies show that <strong>95% of web design is typography</strong>. The words on your screen are how users interact with your product, understand its features, and complete their goals. Poor typography creates friction; excellent typography becomes invisible, letting content shine.</p>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Typography is the voice of your design. Just as tone of voice matters in conversation, typographic choices communicate personality, urgency, and importance to your users.</p>
            </div>
            <h3>The Three Pillars of Good Typography</h3>
            <ul>
                <li><strong>Legibility:</strong> Can users distinguish individual characters?</li>
                <li><strong>Readability:</strong> Can users comfortably read blocks of text?</li>
                <li><strong>Visual Appeal:</strong> Does the typography enhance the overall design?</li>
            </ul>
        `,
        examples: [
            {
                name: "Medium",
                desc: "Clean, readable typography focused on long-form content. Uses Charter (serif) for articles to reduce eye strain during extended reading.",
                mockup: "medium",
                annotations: [
                    { x: 15, y: 20, label: "1", text: "Large, bold headline creates clear entry point" },
                    { x: 85, y: 45, label: "2", text: "Serif body text optimized for long-form reading" },
                    { x: 50, y: 75, label: "3", text: "Generous line height (1.75) reduces eye fatigue" }
                ]
            },
            {
                name: "Stripe",
                desc: "Balances technical content with beautiful type. Custom fonts with generous spacing create clarity and trust.",
                mockup: "stripe",
                annotations: [
                    { x: 20, y: 25, label: "1", text: "Tight letter-spacing on large headlines" },
                    { x: 75, y: 50, label: "2", text: "Clear hierarchy through size and weight" },
                    { x: 40, y: 80, label: "3", text: "Monospace for code maintains technical feel" }
                ]
            },
            {
                name: "Apple",
                desc: "San Francisco font designed specifically for screen legibility. Typography adapts seamlessly across all device sizes.",
                mockup: "apple",
                annotations: [
                    { x: 50, y: 30, label: "1", text: "SF Pro with optical sizing adjusts weight by size" },
                    { x: 25, y: 60, label: "2", text: "Minimal type styles create focus" },
                    { x: 70, y: 85, label: "3", text: "High contrast for accessibility" }
                ]
            }
        ],
        practice: [
            { title: "Typography Audit", desc: "Pick 3 apps you use daily. For each, identify: the primary typeface, how many font sizes you can count, and whether you find the text easy to read. Note what works and what doesn't." },
            { title: "Compare & Contrast", desc: "Visit Medium.com and any news website. Compare their typography choices. Which feels more comfortable to read for 10 minutes? Write down why." }
        ]
    },
    {
        day: 2,
        title: "Typeface vs Font & Categories",
        category: "Fundamentals",
        duration: "30 min",
        lesson: `
            <p>A <strong>typeface</strong> is the design of the letterforms (like Helvetica), while a <strong>font</strong> is a specific instance of that typeface (like Helvetica Bold 12pt). Understanding this distinction helps you communicate precisely with developers and other designers.</p>
            <h3>The Major Typeface Categories</h3>
            <ul>
                <li><strong>Serif:</strong> Has small decorative strokes at letter ends. Examples: Times New Roman, Georgia, Playfair Display. Best for: Long-form reading, traditional brands, editorial.</li>
                <li><strong>Sans-serif:</strong> Clean letters without decorative strokes. Examples: Helvetica, Inter, Roboto. Best for: Digital interfaces, modern brands, UI elements.</li>
                <li><strong>Monospace:</strong> Every character has equal width. Examples: Courier, SF Mono, JetBrains Mono. Best for: Code, data, technical content.</li>
                <li><strong>Display:</strong> Decorative fonts for headlines only. Examples: Lobster, Impact. Best for: Headlines, logos, short text.</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>In UI design, sans-serif fonts dominate because they render clearly at small sizes on screens. However, serifs are making a comeback for brands wanting warmth and personality.</p>
            </div>
        `,
        examples: [
            {
                name: "GitHub",
                desc: "Uses monospace for code and sans-serif (Inter) for UI, clearly separating functional zones through type category.",
                mockup: "github",
                annotations: [
                    { x: 20, y: 30, label: "1", text: "Sans-serif Inter for navigation and UI" },
                    { x: 60, y: 55, label: "2", text: "Monospace font for code blocks" },
                    { x: 40, y: 80, label: "3", text: "Clear visual separation between content types" }
                ]
            },
            {
                name: "New York Times",
                desc: "Combines serif headlines (Cheltenham) with sans-serif navigation, creating classic editorial hierarchy.",
                mockup: "nytimes",
                annotations: [
                    { x: 50, y: 25, label: "1", text: "Serif Cheltenham for authoritative headlines" },
                    { x: 15, y: 50, label: "2", text: "Sans-serif for UI and navigation" },
                    { x: 75, y: 75, label: "3", text: "Georgia for readable body text" }
                ]
            },
            {
                name: "Figma",
                desc: "Uses Inter throughout for its clean, neutral personality that doesn't compete with user designs.",
                mockup: "figma",
                annotations: [
                    { x: 30, y: 35, label: "1", text: "Single typeface creates visual unity" },
                    { x: 70, y: 60, label: "2", text: "Weight variations create hierarchy" },
                    { x: 45, y: 85, label: "3", text: "Neutral type lets user content stand out" }
                ]
            }
        ],
        practice: [
            { title: "Category Recognition", desc: "Open 10 different websites and categorize each primary font as serif, sans-serif, monospace, or display. Notice patterns in different industries." },
            { title: "Context Exercise", desc: "You're designing a meditation app. Which typeface category would you choose and why? Now imagine it's a crypto trading app. Would your choice change?" }
        ]
    },
    {
        day: 3,
        title: "Typography Hierarchy",
        category: "Fundamentals",
        duration: "30 min",
        lesson: `
            <p>Typographic hierarchy is the system of organizing type to establish an order of importance. It guides the reader's eye through content, showing them what to read first, second, and third.</p>
            <h3>The Three Levels of Hierarchy</h3>
            <ul>
                <li><strong>Primary:</strong> The most important element. Usually the headline. Demands immediate attention.</li>
                <li><strong>Secondary:</strong> Supporting information. Subheadings, lead paragraphs, key data points.</li>
                <li><strong>Tertiary:</strong> Body text, captions, metadata. Important but not attention-grabbing.</li>
            </ul>
            <h3>Tools for Creating Hierarchy</h3>
            <ul>
                <li><strong>Size:</strong> Larger text attracts more attention</li>
                <li><strong>Weight:</strong> Bold text stands out from regular weight</li>
                <li><strong>Color:</strong> High contrast or brand colors draw the eye</li>
                <li><strong>Position:</strong> Top-left (in Western reading) gets seen first</li>
                <li><strong>Spacing:</strong> More whitespace around an element increases importance</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Good hierarchy answers the user's question "What should I look at first?" within milliseconds. If users have to figure it out, you've failed.</p>
            </div>
        `,
        examples: [
            {
                name: "Airbnb",
                desc: "Clear three-level hierarchy: Location name (primary), price and rating (secondary), amenities (tertiary). Users scan listings instantly.",
                mockup: "airbnb",
                annotations: [
                    { x: 50, y: 20, label: "1", text: "Primary: Location name in bold, largest size" },
                    { x: 30, y: 50, label: "2", text: "Secondary: Price emphasized with weight" },
                    { x: 70, y: 75, label: "3", text: "Tertiary: Smaller details in lighter color" }
                ]
            },
            {
                name: "Notion",
                desc: "Uses size and weight to distinguish page titles from headings from body text, creating scannable documents.",
                mockup: "notion",
                annotations: [
                    { x: 25, y: 25, label: "1", text: "Page title: 40px bold" },
                    { x: 60, y: 50, label: "2", text: "Headings: 24px semibold" },
                    { x: 45, y: 80, label: "3", text: "Body: 16px regular weight" }
                ]
            },
            {
                name: "Linear",
                desc: "Issue titles are bold and prominent, status tags use color, descriptions are lighter weight—instant hierarchy.",
                mockup: "linear",
                annotations: [
                    { x: 35, y: 30, label: "1", text: "Issue title dominates with size and weight" },
                    { x: 80, y: 45, label: "2", text: "Status uses color for quick scanning" },
                    { x: 50, y: 70, label: "3", text: "Description in muted color, smaller size" }
                ]
            }
        ],
        practice: [
            { title: "Squint Test", desc: "Take a screenshot of any webpage and blur it heavily. Can you still tell what the hierarchy is? The blurred shapes should show what's most important." },
            { title: "Redesign Exercise", desc: "Find a text-heavy page with poor hierarchy (government websites work great). Sketch how you'd reorganize it using only typography changes—no layout changes allowed." }
        ]
    },
    {
        day: 4,
        title: "The Typographic Scale",
        category: "Fundamentals",
        duration: "30 min",
        lesson: `
            <p>A typographic scale is a system of font sizes that create visual harmony. Rather than picking arbitrary sizes, professional designers use mathematical ratios to generate size relationships that feel balanced.</p>
            <h3>Common Scale Ratios</h3>
            <ul>
                <li><strong>Minor Second (1.067):</strong> Very subtle differences, dense content</li>
                <li><strong>Major Second (1.125):</strong> Subtle but noticeable, compact UIs</li>
                <li><strong>Minor Third (1.2):</strong> Balanced, most common for body text</li>
                <li><strong>Major Third (1.25):</strong> Clear hierarchy, editorial feel</li>
                <li><strong>Perfect Fourth (1.333):</strong> Strong contrast, bold hierarchy</li>
                <li><strong>Golden Ratio (1.618):</strong> Dramatic differences, hero sections</li>
            </ul>
            <h3>Building Your Scale</h3>
            <p>Start with your base size (typically 16px for web). Multiply up for headings, divide down for small text. Example using 1.25 ratio:</p>
            <p><strong>10px → 12px → 16px (base) → 20px → 25px → 31px → 39px → 49px</strong></p>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Stick to 4-6 sizes in your scale. More sizes create visual noise. Each size should have a clear purpose: body, small, heading 1, heading 2, etc.</p>
            </div>
        `,
        examples: [
            {
                name: "Material Design",
                desc: "Google's type scale uses a 1.25 ratio starting from 14px, providing 13 carefully calculated sizes for any use case.",
                mockup: "material",
                annotations: [
                    { x: 20, y: 30, label: "1", text: "Display: 57px for hero text" },
                    { x: 50, y: 55, label: "2", text: "Headline: 32px for section headers" },
                    { x: 75, y: 80, label: "3", text: "Body: 16px base for readability" }
                ]
            },
            {
                name: "Tailwind CSS",
                desc: "Offers a modular scale from xs to 9xl, making it easy for designers to maintain consistency across projects.",
                mockup: "tailwind",
                annotations: [
                    { x: 30, y: 25, label: "1", text: "9 predefined sizes with clear naming" },
                    { x: 60, y: 50, label: "2", text: "Each step is ~1.125-1.25x larger" },
                    { x: 45, y: 75, label: "3", text: "Consistent across all projects" }
                ]
            },
            {
                name: "IBM Carbon",
                desc: "Uses an expressive scale (1.25) for marketing and a productive scale (1.125) for dense data applications.",
                mockup: "carbon",
                annotations: [
                    { x: 25, y: 35, label: "1", text: "Expressive: larger jumps for impact" },
                    { x: 70, y: 55, label: "2", text: "Productive: tighter scale for density" },
                    { x: 50, y: 80, label: "3", text: "Both scales share the same base" }
                ]
            }
        ],
        practice: [
            { title: "Calculate Your Scale", desc: "Using a 1.25 ratio and 16px base, calculate 8 sizes in your scale. Then try with a 1.333 ratio. Which feels right for a dashboard app vs a blog?" },
            { title: "Audit Real Sites", desc: "Use browser DevTools to inspect 5 different websites. Note every font size used. Do they follow a scale or seem random? What's the effect?" }
        ]
    },
    {
        day: 5,
        title: "Line Length & Readability",
        category: "Fundamentals",
        duration: "30 min",
        lesson: `
            <p>Line length (or measure) is the width of a text block, typically measured in characters per line. It's one of the most important factors in readability, yet often overlooked.</p>
            <h3>The Ideal Line Length</h3>
            <ul>
                <li><strong>Optimal:</strong> 45-75 characters per line (including spaces)</li>
                <li><strong>Comfortable maximum:</strong> 90 characters</li>
                <li><strong>Minimum:</strong> 30 characters (any less feels fragmented)</li>
            </ul>
            <h3>Why It Matters</h3>
            <p>When lines are too long, readers struggle to track back to the start of the next line. When too short, constant line breaks disrupt reading rhythm. Research shows comprehension drops significantly outside the 45-75 character range.</p>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>At 16px font size, 65 characters is roughly 600-700px wide. This is why content areas on well-designed sites rarely exceed 700px even on wide screens.</p>
            </div>
            <h3>Implementing Good Line Length</h3>
            <p>Use CSS max-width on text containers. Consider using the 'ch' unit for precise control: <strong>max-width: 65ch</strong> sets width to exactly 65 characters.</p>
        `,
        examples: [
            {
                name: "Medium",
                desc: "Article width is capped at ~680px regardless of screen size, maintaining optimal reading experience on any device.",
                mockup: "medium-width",
                annotations: [
                    { x: 15, y: 40, label: "1", text: "Fixed max-width of ~680px" },
                    { x: 85, y: 40, label: "2", text: "Generous margins on large screens" },
                    { x: 50, y: 75, label: "3", text: "~65 characters per line" }
                ]
            },
            {
                name: "Apple Docs",
                desc: "Uses a fixed content width with generous margins, making dense technical documentation readable.",
                mockup: "apple-docs",
                annotations: [
                    { x: 30, y: 30, label: "1", text: "Sidebar navigation separate from content" },
                    { x: 60, y: 55, label: "2", text: "Content column ~75ch max" },
                    { x: 45, y: 80, label: "3", text: "Code blocks can extend wider" }
                ]
            },
            {
                name: "Substack",
                desc: "Newsletter content sits in a narrow column optimized for the long-form reading experience.",
                mockup: "substack",
                annotations: [
                    { x: 50, y: 25, label: "1", text: "Centered, narrow column (~600px)" },
                    { x: 25, y: 55, label: "2", text: "Large text (18-20px) compensates" },
                    { x: 70, y: 80, label: "3", text: "Optimal ~55 characters per line" }
                ]
            }
        ],
        practice: [
            { title: "Character Count", desc: "Copy a paragraph from your favorite website into a text editor. Count characters per line. Is it within 45-75? How does it feel to read?" },
            { title: "Width Experiment", desc: "Create a text block in Figma or code. Set it to 400px, 700px, and 1000px wide. Read the same content at each width. Notice how your experience changes." }
        ]
    },
    // WEEK 2: CORE CONCEPTS
    {
        day: 6,
        title: "Font Weight & Contrast",
        category: "Core Concepts",
        duration: "30 min",
        lesson: `
            <p>Font weight refers to the thickness of character strokes, ranging from thin/light to heavy/black. Strategic use of weight creates visual contrast that guides attention and establishes hierarchy without changing font size.</p>
            <h3>Common Weight Names & Values</h3>
            <ul>
                <li><strong>100 Thin:</strong> Delicate, decorative use only</li>
                <li><strong>300 Light:</strong> Elegant but can reduce legibility</li>
                <li><strong>400 Regular:</strong> Default for body text</li>
                <li><strong>500 Medium:</strong> Slightly emphasized, good for subheadings</li>
                <li><strong>600 Semibold:</strong> Strong emphasis without being heavy</li>
                <li><strong>700 Bold:</strong> Headlines, important UI elements</li>
                <li><strong>900 Black:</strong> Maximum impact, use sparingly</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Skip one weight for clear contrast. Going from 400 to 500 is barely noticeable; going from 400 to 600 or 700 creates clear differentiation.</p>
            </div>
        `,
        examples: [
            {
                name: "Spotify",
                desc: "Uses weight extensively—bold for headlines, medium for navigation, regular for descriptions. Creates hierarchy without multiple sizes.",
                mockup: "spotify",
                annotations: [
                    { x: 30, y: 25, label: "1", text: "Bold (700) for album/playlist titles" },
                    { x: 65, y: 50, label: "2", text: "Medium (500) for artist names" },
                    { x: 45, y: 75, label: "3", text: "Regular (400) for metadata" }
                ]
            },
            {
                name: "Slack",
                desc: "Channel names are bold, messages are regular weight. This tiny difference makes scanning conversations effortless.",
                mockup: "slack",
                annotations: [
                    { x: 20, y: 35, label: "1", text: "Bold channel names for navigation" },
                    { x: 70, y: 50, label: "2", text: "Semibold usernames in messages" },
                    { x: 50, y: 75, label: "3", text: "Regular weight for message content" }
                ]
            },
            {
                name: "Linear",
                desc: "Employs semibold (600) for project names and bold (700) for emphasis, keeping the interface clean yet navigable.",
                mockup: "linear-weight",
                annotations: [
                    { x: 25, y: 30, label: "1", text: "Semibold for project/team names" },
                    { x: 60, y: 55, label: "2", text: "Regular for descriptions" },
                    { x: 80, y: 80, label: "3", text: "Bold only for key actions" }
                ]
            }
        ],
        practice: [
            { title: "Weight-Only Hierarchy", desc: "Design a card component using only ONE font size. Create hierarchy using weights only (regular, medium, bold). Can you make it scannable?" },
            { title: "Cross-Device Test", desc: "Create text in weights 100-700 and view on both a retina and standard display. Note which weights become problematic at small sizes." }
        ]
    },
    {
        day: 7,
        title: "Letter Spacing (Tracking)",
        category: "Core Concepts",
        duration: "30 min",
        lesson: `
            <p>Letter spacing (or tracking) is the uniform adjustment of space between all characters in a text block. Unlike kerning, tracking affects every letter equally. It's a powerful tool for improving readability and aesthetic.</p>
            <h3>When to Adjust Tracking</h3>
            <ul>
                <li><strong>ALL CAPS TEXT:</strong> Increase tracking (+2-5%). Uppercase letters are designed to start words, not sit together.</li>
                <li><strong>Small text (&lt;12px):</strong> Slight increase improves legibility</li>
                <li><strong>Large headlines:</strong> Often decrease slightly (-1-2%) for tighter, more impactful look</li>
                <li><strong>Body text:</strong> Usually best left at default (0)</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>When text is uppercase or very small, default spacing often feels cramped. A little extra breathing room dramatically improves readability.</p>
            </div>
            <h3>CSS Letter Spacing</h3>
            <p>Use relative units (em) rather than pixels: <strong>letter-spacing: 0.05em</strong> adds 5% of the font size. This scales properly when font sizes change.</p>
        `,
        examples: [
            {
                name: "Apple",
                desc: "Applies generous tracking to navigation labels and all-caps text, giving their UI an airy, premium feel.",
                mockup: "apple-tracking",
                annotations: [
                    { x: 50, y: 25, label: "1", text: "Uppercase nav with +5% tracking" },
                    { x: 30, y: 55, label: "2", text: "Headlines with tight -1% tracking" },
                    { x: 70, y: 80, label: "3", text: "Body text at default spacing" }
                ]
            },
            {
                name: "Stripe",
                desc: "Uses tight tracking on large display headlines and increased tracking on small labels and metadata.",
                mockup: "stripe-tracking",
                annotations: [
                    { x: 40, y: 30, label: "1", text: "Display text: -2% for impact" },
                    { x: 65, y: 55, label: "2", text: "Labels: +3% for small caps" },
                    { x: 25, y: 75, label: "3", text: "Code: default monospace spacing" }
                ]
            },
            {
                name: "Squarespace",
                desc: "Navigation and section labels use uppercase with increased tracking, a signature part of their brand identity.",
                mockup: "squarespace",
                annotations: [
                    { x: 50, y: 20, label: "1", text: "Navigation: ALL CAPS + 10% tracking" },
                    { x: 30, y: 50, label: "2", text: "Section labels: +8% tracking" },
                    { x: 70, y: 75, label: "3", text: "Body: normal tracking" }
                ]
            }
        ],
        practice: [
            { title: "Tracking Comparison", desc: "Create 'SIGN UP' button text with 0%, 3%, and 6% tracking. Which feels most balanced? Now try in sentence case—does the same tracking work?" },
            { title: "Small Text Optimization", desc: "Set a caption (10px) with default tracking. Increase tracking incrementally. Find the point where it becomes more readable without feeling stretched." }
        ]
    },
    {
        day: 8,
        title: "Line Height (Leading)",
        category: "Core Concepts",
        duration: "30 min",
        lesson: `
            <p>Line height is the vertical space between baselines of text. It's crucial for readability—too tight and lines blur together; too loose and paragraphs feel disconnected.</p>
            <h3>Line Height Guidelines</h3>
            <ul>
                <li><strong>Body text:</strong> 1.5-1.7 (150-170% of font size)</li>
                <li><strong>Headlines:</strong> 1.1-1.3 (tighter for impact)</li>
                <li><strong>Small text:</strong> 1.6-1.8 (more space for legibility)</li>
                <li><strong>Buttons/Labels:</strong> 1.0-1.2 (single-line, tight)</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Line height should increase as line length increases. Long lines need more vertical space to help the eye track back to the start of the next line.</p>
            </div>
            <h3>Using Unitless Values</h3>
            <p>Prefer unitless line-height values (<strong>line-height: 1.5</strong>) over pixels or percentages. Unitless values scale properly when font size changes.</p>
        `,
        examples: [
            {
                name: "Medium",
                desc: "Uses line-height: 1.75 for articles, creating generous vertical rhythm that makes long reads comfortable.",
                mockup: "medium-leading",
                annotations: [
                    { x: 20, y: 30, label: "1", text: "Article title: line-height 1.2" },
                    { x: 50, y: 55, label: "2", text: "Body paragraphs: line-height 1.75" },
                    { x: 75, y: 80, label: "3", text: "Captions: line-height 1.5" }
                ]
            },
            {
                name: "Notion",
                desc: "Adapts line height based on block type—tight for headings, relaxed for paragraphs, compact for database views.",
                mockup: "notion-leading",
                annotations: [
                    { x: 30, y: 25, label: "1", text: "Headings: 1.25 for compactness" },
                    { x: 60, y: 50, label: "2", text: "Paragraphs: 1.6 for readability" },
                    { x: 45, y: 80, label: "3", text: "Tables: 1.3 for data density" }
                ]
            },
            {
                name: "GitHub",
                desc: "Code blocks use ~1.4 line height while documentation uses ~1.6, optimizing for each content type.",
                mockup: "github-leading",
                annotations: [
                    { x: 40, y: 35, label: "1", text: "README prose: 1.6 line-height" },
                    { x: 70, y: 60, label: "2", text: "Code blocks: 1.4 for density" },
                    { x: 25, y: 80, label: "3", text: "Comments: 1.5 balanced" }
                ]
            }
        ],
        practice: [
            { title: "Readability Test", desc: "Copy a long paragraph and display it at line-heights 1.2, 1.5, and 1.8. Read each version. Which feels most comfortable for 5+ minutes?" },
            { title: "Headline vs Body", desc: "Create a heading and paragraph pair. Start both at 1.5 line height. Adjust heading to 1.2. Notice how it creates better visual separation." }
        ]
    },
    {
        day: 9,
        title: "Kerning & Optical Adjustments",
        category: "Core Concepts",
        duration: "30 min",
        lesson: `
            <p>Kerning is the adjustment of space between specific letter pairs. Unlike tracking, kerning fixes optical illusions where certain combinations appear too tight or loose—like "AV" or "To".</p>
            <h3>Kerning in UI Design</h3>
            <p>Modern fonts include kerning tables that browsers apply automatically. However, knowing when kerning fails helps you spot and fix problems:</p>
            <ul>
                <li><strong>Large display text:</strong> Kerning issues become visible at large sizes</li>
                <li><strong>Logo design:</strong> Often requires manual kerning adjustment</li>
                <li><strong>Problematic pairs:</strong> AV, AW, LT, TA, Yo, We</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>For body text, trust the font's built-in kerning. For headlines and logos, zoom in and check problematic pairs manually. Your eye is the final judge.</p>
            </div>
        `,
        examples: [
            {
                name: "Airbnb Logo",
                desc: "The custom wordmark has carefully adjusted kerning—notice how the 'irb' letters feel evenly spaced despite different shapes.",
                mockup: "airbnb-kern",
                annotations: [
                    { x: 30, y: 40, label: "1", text: "Custom kerning on 'Ai' pair" },
                    { x: 55, y: 40, label: "2", text: "Optically balanced 'rb' spacing" },
                    { x: 80, y: 40, label: "3", text: "Consistent visual rhythm" }
                ]
            },
            {
                name: "Netflix",
                desc: "Their logo uses tight, custom kerning that creates a bold, connected feel impossible with default spacing.",
                mockup: "netflix-kern",
                annotations: [
                    { x: 25, y: 45, label: "1", text: "Very tight 'Ne' pair" },
                    { x: 50, y: 45, label: "2", text: "Balanced 'tfl' sequence" },
                    { x: 75, y: 45, label: "3", text: "Consistent negative space" }
                ]
            },
            {
                name: "YouTube",
                desc: "The 'You' and 'Tube' have carefully balanced spacing where the 'T' and 'u' meet in the middle.",
                mockup: "youtube-kern",
                annotations: [
                    { x: 40, y: 45, label: "1", text: "Adjusted 'Tu' kerning pair" },
                    { x: 65, y: 45, label: "2", text: "Optical balance at word join" },
                    { x: 20, y: 70, label: "3", text: "Consistent letter spacing" }
                ]
            }
        ],
        practice: [
            { title: "Spot the Problem", desc: "Type 'AVATAR WAVE TOKYO' at 72px in a few different fonts. Which letter combinations look too tight or loose? Try manually adjusting in Figma." },
            { title: "Optical Alignment", desc: "Create a square and circle of the 'same' height. Place them on a baseline. Does the circle look smaller? Extend it slightly until they appear equal." }
        ]
    },
    {
        day: 10,
        title: "Alignment & Text Blocks",
        category: "Core Concepts",
        duration: "30 min",
        lesson: `
            <p>Text alignment affects both readability and visual harmony. The four main alignments each have specific use cases, and choosing wrong can make your interface feel chaotic.</p>
            <h3>The Four Alignments</h3>
            <ul>
                <li><strong>Left-aligned:</strong> Default for body text in LTR languages. Creates clean left edge for the eye.</li>
                <li><strong>Center-aligned:</strong> Good for short headlines, cards, or focused messages. Avoid for body text.</li>
                <li><strong>Right-aligned:</strong> Useful for numbers in tables, dates. Hard to read for paragraphs.</li>
                <li><strong>Justified:</strong> Both edges aligned. Creates uneven word spacing. Only use with hyphenation.</li>
            </ul>
            <div class="key-insight">
                <div class="key-insight-label">Key Insight</div>
                <p>Center alignment is seductive but dangerous. It works for short, punchy text but creates ragged edges on both sides that make finding the next line difficult.</p>
            </div>
        `,
        examples: [
            {
                name: "Stripe Docs",
                desc: "Strictly left-aligned body text, center-aligned section headings. Consistency makes long documentation scannable.",
                mockup: "stripe-align",
                annotations: [
                    { x: 50, y: 25, label: "1", text: "Section titles: centered" },
                    { x: 25, y: 55, label: "2", text: "All body text: left-aligned" },
                    { x: 70, y: 80, label: "3", text: "Code blocks: left-aligned" }
                ]
            },
            {
                name: "Apple Product",
                desc: "Center alignment for hero sections, switching to left for detailed specs. Each alignment choice is intentional.",
                mockup: "apple-align",
                annotations: [
                    { x: 50, y: 30, label: "1", text: "Hero: centered for impact" },
                    { x: 30, y: 60, label: "2", text: "Features: left for scanning" },
                    { x: 70, y: 85, label: "3", text: "Specs: left-aligned lists" }
                ]
            },
            {
                name: "The Economist",
                desc: "Uses justified text with sophisticated hyphenation, only possible because of strict editorial process and wide columns.",
                mockup: "economist",
                annotations: [
                    { x: 20, y: 35, label: "1", text: "Justified with hyphenation" },
                    { x: 80, y: 35, label: "2", text: "Wide columns reduce rivers" },
                    { x: 50, y: 75, label: "3", text: "Headlines: left-aligned" }
                ]
            }
        ],
        practice: [
            { title: "Alignment Impact", desc: "Take a 4-line paragraph and display it left-aligned, centered, and justified. Read each version. Which is fastest to scan?" },
            { title: "Card Layout", desc: "Design a product card with title, description, and price. Try left-aligned, centered, and mixed alignment. Which creates clearest hierarchy?" }
        ]
    },
    // Days 11-30 continue with same structure...
    {
        day: 11, title: "Responsive Typography Basics", category: "Core Concepts", duration: "30 min",
        lesson: `<p>Responsive typography ensures text is optimally sized across all screen sizes. What works on desktop often fails on mobile—text comfortable at arm's length becomes too small handheld.</p><h3>Key Principles</h3><ul><li><strong>Base size adjustments:</strong> Mobile body text often needs to be slightly larger (17-18px vs 16px)</li><li><strong>Line length constraints:</strong> Narrow screens naturally create better line lengths</li><li><strong>Headline scaling:</strong> Large desktop headlines must shrink significantly on mobile</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Don't just shrink everything proportionally. A 64px desktop headline doesn't become 32px on mobile—it might become 28px. Base text might stay the same or even increase.</p></div>`,
        examples: [
            { name: "Airbnb", desc: "Headlines shrink dramatically on mobile while body text stays readable. Search interface typography restructures for touch.", mockup: "airbnb-resp", annotations: [{ x: 30, y: 30, label: "1", text: "Desktop: 48px headlines" }, { x: 70, y: 50, label: "2", text: "Mobile: 24px headlines" }, { x: 50, y: 80, label: "3", text: "Body stays 16-17px" }] },
            { name: "Stripe", desc: "Homepage uses fluid typography—headlines scale smoothly between breakpoints rather than jumping.", mockup: "stripe-resp", annotations: [{ x: 40, y: 35, label: "1", text: "Fluid scaling with clamp()" }, { x: 60, y: 60, label: "2", text: "No jarring size jumps" }, { x: 30, y: 85, label: "3", text: "Consistent proportions" }] },
            { name: "Apple", desc: "Product pages show hero text transforming from massive desktop statements to readable mobile sizes.", mockup: "apple-resp", annotations: [{ x: 50, y: 25, label: "1", text: "Desktop: 80px+ display" }, { x: 25, y: 55, label: "2", text: "Tablet: 48px" }, { x: 75, y: 80, label: "3", text: "Mobile: 32px" }] }
        ],
        practice: [
            { title: "Breakpoint Analysis", desc: "Pick a website and view at 1440px, 768px, and 375px. Note every font size that changes. Is scaling smooth or jumpy?" },
            { title: "Mobile Reading Test", desc: "Send yourself a text-heavy page and read it on your phone for 2 minutes. Is text comfortable? Note what you'd change." }
        ]
    },
    {
        day: 12, title: "Responsive Type Scales", category: "Core Concepts", duration: "30 min",
        lesson: `<p>A responsive type scale adapts your typography system across breakpoints. Rather than arbitrarily changing sizes, you maintain mathematical relationships while adjusting for different screens.</p><h3>Approaches</h3><ul><li><strong>Multiple fixed scales:</strong> Different ratios for mobile (1.125) vs desktop (1.25)</li><li><strong>Fluid typography:</strong> Sizes interpolate smoothly using CSS clamp()</li><li><strong>Viewport-based:</strong> Sizes tied to viewport width (vw units)</li></ul><h3>CSS Fluid Typography</h3><p>The modern approach uses clamp(): <strong>font-size: clamp(1rem, 0.5rem + 2vw, 2rem)</strong></p><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Fluid typography removes the need for media query breakpoints for font sizes, creating smoother experiences as users resize or rotate devices.</p></div>`,
        examples: [
            { name: "Utopia.fyi", desc: "Tool that generates fluid type scales showing how mathematical scales smoothly interpolate between screen sizes.", mockup: "utopia", annotations: [{ x: 30, y: 30, label: "1", text: "Min and max size defined" }, { x: 60, y: 55, label: "2", text: "Smooth interpolation" }, { x: 45, y: 80, label: "3", text: "Scale ratio preserved" }] },
            { name: "CSS Tricks", desc: "Articles use fluid typography—resize browser and watch font sizes scale smoothly without breakpoints.", mockup: "csstricks", annotations: [{ x: 40, y: 35, label: "1", text: "Headlines use clamp()" }, { x: 70, y: 60, label: "2", text: "Body adapts fluidly" }, { x: 25, y: 85, label: "3", text: "No media queries needed" }] },
            { name: "Every Layout", desc: "Demonstrates how fluid typography creates resilient designs that work at any viewport size.", mockup: "everylayout", annotations: [{ x: 50, y: 30, label: "1", text: "Intrinsic sizing" }, { x: 30, y: 55, label: "2", text: "Fluid everything" }, { x: 70, y: 80, label: "3", text: "No fixed breakpoints" }] }
        ],
        practice: [
            { title: "Build Fluid Scale", desc: "Create headings using CSS clamp() that scale from mobile to desktop. Test at every viewport width from 320px to 1440px." },
            { title: "Compare Approaches", desc: "Build same layout twice: once with fixed sizes + media queries, once with fluid typography. Which is easier to maintain?" }
        ]
    },
    {
        day: 13, title: "Type Systems Introduction", category: "Core Concepts", duration: "30 min",
        lesson: `<p>A type system is a comprehensive framework defining every typographic decision in your product. It includes font families, scales, weights, line heights, and usage guidelines.</p><h3>Components of a Type System</h3><ul><li><strong>Font families:</strong> Primary (body), secondary (display), monospace</li><li><strong>Type scale:</strong> Mathematical sizes used</li><li><strong>Semantic names:</strong> "heading-lg" not "text-32px"</li><li><strong>Weight pairings:</strong> Which weights and when</li><li><strong>Line heights:</strong> Leading for each use case</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Semantic naming is crucial. "body-text" means the same thing everywhere; "text-14" might be body in one place and caption elsewhere.</p></div>`,
        examples: [
            { name: "Material Design", desc: "Google's type system defines 13 text styles with specific fonts, weights, sizes, and use cases.", mockup: "material-sys", annotations: [{ x: 25, y: 30, label: "1", text: "Display styles for heroes" }, { x: 60, y: 55, label: "2", text: "Body styles for content" }, { x: 45, y: 80, label: "3", text: "Label styles for UI" }] },
            { name: "IBM Carbon", desc: "Offers two complete type systems: 'Productive' for dense UIs and 'Expressive' for marketing.", mockup: "carbon-sys", annotations: [{ x: 30, y: 35, label: "1", text: "Productive: tight scale" }, { x: 70, y: 55, label: "2", text: "Expressive: open scale" }, { x: 50, y: 80, label: "3", text: "Shared base tokens" }] },
            { name: "Atlassian", desc: "Type system includes not just styles but tone guidelines—what voice each text level should use.", mockup: "atlassian", annotations: [{ x: 40, y: 30, label: "1", text: "Visual style tokens" }, { x: 65, y: 55, label: "2", text: "Voice guidelines" }, { x: 30, y: 80, label: "3", text: "Usage documentation" }] }
        ],
        practice: [
            { title: "Audit Existing Styles", desc: "Open an app you use frequently. Document every unique text style. How many are there? Are there duplicates?" },
            { title: "Create Semantic Names", desc: "For styles you found, create semantic names. Group into categories like 'display', 'body', 'ui', 'utility'." }
        ]
    },
    {
        day: 14, title: "Building a Type System", category: "Core Concepts", duration: "30 min",
        lesson: `<p>Today we put theory into practice by building a type system from scratch. This process applies to any project.</p><h3>Step-by-Step Process</h3><ol><li>Define base: Choose body font size (typically 16px) and family</li><li>Select scale ratio: 1.2 for compact, 1.25 balanced, 1.333 bold</li><li>Generate sizes: Calculate 6-8 sizes from base and ratio</li><li>Assign line heights: Tighter for headings, looser for body</li><li>Define weights: Pick 2-3 weights that work together</li><li>Create semantic tokens: Name each style by use</li><li>Document everything: Usage guidelines prevent misuse</li></ol><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Start minimal. It's easier to add styles than remove them. Most interfaces need fewer than 10 distinct text styles.</p></div>`,
        examples: [
            { name: "Tailwind Typography", desc: "Provides carefully designed type system as starting point, showing how to balance flexibility with consistency.", mockup: "tailwind-sys", annotations: [{ x: 35, y: 30, label: "1", text: "Prose plugin defaults" }, { x: 65, y: 55, label: "2", text: "Customizable scale" }, { x: 45, y: 80, label: "3", text: "Semantic class names" }] },
            { name: "Shopify Polaris", desc: "Documents exactly which type styles to use where, with code examples and accessibility guidelines.", mockup: "polaris", annotations: [{ x: 30, y: 35, label: "1", text: "Text component variants" }, { x: 70, y: 55, label: "2", text: "Usage guidelines" }, { x: 50, y: 80, label: "3", text: "A11y requirements" }] },
            { name: "Vercel Design", desc: "Minimal type system with just 6 styles that cover all product and marketing needs.", mockup: "vercel-sys", annotations: [{ x: 40, y: 30, label: "1", text: "Display, Heading, Body" }, { x: 60, y: 55, label: "2", text: "Label, Caption, Code" }, { x: 30, y: 80, label: "3", text: "That's it—6 styles" }] }
        ],
        practice: [
            { title: "Build Your System", desc: "Create complete type system: 1 font family, 6 sizes, 3 weights, line heights for each. Document when to use each." },
            { title: "Stress Test", desc: "Design a page using only your system: navbar, hero, cards, form, footer. Did you need to break rules anywhere?" }
        ]
    },
    {
        day: 15, title: "Typography in Design Systems", category: "Core Concepts", duration: "30 min",
        lesson: `<p>In a design system, typography becomes code. Your styles are design tokens—variables that bridge design and development.</p><h3>Design Tokens for Typography</h3><ul><li><strong>Primitive tokens:</strong> Raw values (font-size-16, font-weight-700)</li><li><strong>Semantic tokens:</strong> Usage-based names (heading-lg-size, body-weight)</li><li><strong>Component tokens:</strong> Specific to UI elements (button-text-size)</li></ul><h3>Token Structure Example</h3><p>heading-lg: { size: 32px, weight: 700, line-height: 1.2, letter-spacing: -0.02em }</p><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Design tokens are the single source of truth. Change a token once, and every component using it updates automatically.</p></div>`,
        examples: [
            { name: "GitHub Primer", desc: "Open-source design system with publicly available typography tokens showing how real systems document type.", mockup: "primer", annotations: [{ x: 30, y: 30, label: "1", text: "Primitive size tokens" }, { x: 65, y: 55, label: "2", text: "Semantic text styles" }, { x: 45, y: 80, label: "3", text: "Component overrides" }] },
            { name: "Salesforce Lightning", desc: "Three-tier token system (global, alias, component) demonstrating sophisticated token architecture.", mockup: "lightning", annotations: [{ x: 40, y: 35, label: "1", text: "Global base values" }, { x: 70, y: 55, label: "2", text: "Alias semantic layer" }, { x: 25, y: 80, label: "3", text: "Component specifics" }] },
            { name: "Adobe Spectrum", desc: "Shows how tokens support theming—same semantic tokens output different values for different themes.", mockup: "spectrum", annotations: [{ x: 35, y: 30, label: "1", text: "Theme-agnostic tokens" }, { x: 60, y: 55, label: "2", text: "Light theme values" }, { x: 50, y: 80, label: "3", text: "Dark theme values" }] }
        ],
        practice: [
            { title: "Create Token Structure", desc: "Convert your type system into design tokens. Create both primitive and semantic layers." },
            { title: "Implement in Code", desc: "Convert tokens to CSS custom properties. Build a simple page using only token values—no hardcoded typography." }
        ]
    },
    // WEEK 4-6: ADVANCED TOPICS
    { day: 16, title: "Typography Accessibility", category: "Advanced", duration: "30 min", lesson: `<p>Accessible typography ensures everyone can read your content, including people with visual impairments and dyslexia.</p><h3>WCAG Requirements</h3><ul><li>Text resize: Content readable at 200% zoom</li><li>Line height: Minimum 1.5 for body</li><li>Paragraph spacing: At least 2x font size</li><li>Letter spacing: Users can increase to 0.12em</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Accessibility improvements help everyone. Larger text, better spacing, and clearer hierarchy make reading easier for all users.</p></div>`, examples: [{ name: "GOV.UK", desc: "Gold standard for accessible typography: 19px body, 1.5 line height, max 75 characters.", mockup: "govuk", annotations: [{ x: 30, y: 35, label: "1", text: "19px body text" }, { x: 65, y: 55, label: "2", text: "1.5 line-height" }, { x: 45, y: 80, label: "3", text: "Max 75 characters" }] }, { name: "BBC", desc: "Clear hierarchy and generous spacing, tested with users who have various accessibility needs.", mockup: "bbc", annotations: [{ x: 40, y: 30, label: "1", text: "High contrast text" }, { x: 60, y: 55, label: "2", text: "Clear hierarchy" }, { x: 30, y: 80, label: "3", text: "Resizable text" }] }, { name: "A11y Project", desc: "Website dedicated to accessibility naturally practices exemplary typography choices.", mockup: "a11y", annotations: [{ x: 50, y: 35, label: "1", text: "Focus indicators" }, { x: 25, y: 60, label: "2", text: "Skip links" }, { x: 70, y: 80, label: "3", text: "Semantic headings" }] }], practice: [{ title: "Accessibility Audit", desc: "Test your project at 200% zoom. Does text overflow? Can you still navigate? Note every issue." }, { title: "WCAG Check", desc: "Review your type system against WCAG: line height ≥1.5, paragraph spacing ≥2em. What needs fixing?" }] },
    { day: 17, title: "Color & Contrast in Typography", category: "Advanced", duration: "30 min", lesson: `<p>Color contrast determines whether text is readable. WCAG defines minimum contrast ratios for accessibility.</p><h3>WCAG Contrast Requirements</h3><ul><li><strong>Normal text (AA):</strong> 4.5:1 minimum</li><li><strong>Large text (AA):</strong> 3:1 minimum</li><li><strong>Enhanced (AAA):</strong> 7:1 for normal text</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Light gray text on white is a common mistake. That elegant #999 on #FFF might only achieve 2.8:1—failing accessibility.</p></div>`, examples: [{ name: "Stripe", desc: "Carefully selected palette where even lightest text (#6B7280) maintains 4.5:1 against white.", mockup: "stripe-color", annotations: [{ x: 30, y: 30, label: "1", text: "#6B7280 passes AA" }, { x: 60, y: 55, label: "2", text: "Primary text: 12:1" }, { x: 45, y: 80, label: "3", text: "Links: distinct color" }] }, { name: "Notion", desc: "Light gray text colors precisely calibrated to pass AA while maintaining minimal aesthetic.", mockup: "notion-color", annotations: [{ x: 40, y: 35, label: "1", text: "Muted grays pass 4.5:1" }, { x: 70, y: 55, label: "2", text: "Placeholder at 3:1" }, { x: 25, y: 80, label: "3", text: "Focus states higher" }] }, { name: "Linear", desc: "Dark theme with text colors providing sufficient contrast without being harsh.", mockup: "linear-color", annotations: [{ x: 35, y: 30, label: "1", text: "#EDEDED on #111" }, { x: 65, y: 55, label: "2", text: "Muted: #A1A1A1" }, { x: 50, y: 80, label: "3", text: "Both pass WCAG AA" }] }], practice: [{ title: "Contrast Audit", desc: "Check every text color in your project against its background using WebAIM Contrast Checker." }, { title: "Fix Failing Colors", desc: "For colors that failed, find closest color that passes. How much did aesthetic change?" }] },
    { day: 18, title: "International Typography", category: "Advanced", duration: "30 min", lesson: `<p>Global products need typography that works across languages and scripts—text expansion, different writing systems, and cultural conventions.</p><h3>Key Considerations</h3><ul><li><strong>Text expansion:</strong> German can be 30% longer than English</li><li><strong>Text contraction:</strong> Chinese might be 50% shorter</li><li><strong>RTL support:</strong> Arabic and Hebrew read right-to-left</li><li><strong>Character sets:</strong> Ensure font includes needed glyphs</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Choosing a font with extensive language support (like Noto Sans) prevents broken text when users switch languages.</p></div>`, examples: [{ name: "Google Noto", desc: "Font family created to support every language with consistent aesthetic. 'No more tofu' (missing character boxes).", mockup: "noto", annotations: [{ x: 30, y: 30, label: "1", text: "Latin support" }, { x: 60, y: 50, label: "2", text: "CJK characters" }, { x: 45, y: 75, label: "3", text: "Arabic script" }] }, { name: "Airbnb i18n", desc: "Localized sites maintain brand consistency while respecting each language's typographic conventions.", mockup: "airbnb-i18n", annotations: [{ x: 40, y: 35, label: "1", text: "Flexible layouts" }, { x: 70, y: 55, label: "2", text: "RTL support" }, { x: 25, y: 80, label: "3", text: "Local fonts" }] }, { name: "Twitter/X", desc: "Handles RTL, CJK, and Latin scripts seamlessly with typography adapting to each writing system.", mockup: "twitter-i18n", annotations: [{ x: 35, y: 30, label: "1", text: "Script detection" }, { x: 65, y: 55, label: "2", text: "Dynamic alignment" }, { x: 50, y: 80, label: "3", text: "Font fallbacks" }] }], practice: [{ title: "Expansion Test", desc: "Run UI text through Google Translate to German and Russian. Do your layouts still work?" }, { title: "Font Coverage", desc: "Test your font with Japanese, Arabic, and Cyrillic. Does it render correctly? Define fallbacks." }] },
    { day: 19, title: "Variable Fonts", category: "Advanced", duration: "30 min", lesson: `<p>Variable fonts contain multiple weights, widths, and styles in a single file, allowing infinite variations while reducing file sizes.</p><h3>How Variable Fonts Work</h3><ul><li><strong>Weight (wght):</strong> 100-900 with any value between</li><li><strong>Width (wdth):</strong> Condensed to extended</li><li><strong>Slant (slnt):</strong> Upright to oblique</li><li><strong>Custom axes:</strong> Some fonts include unique properties</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Loading 8 static weights might be 800KB. One variable font covering all weights could be 150KB—faster loads and more flexibility.</p></div>`, examples: [{ name: "Google Fonts", desc: "Now offers variable versions of popular fonts like Roboto Flex and Inter for easy implementation.", mockup: "gfonts-var", annotations: [{ x: 30, y: 30, label: "1", text: "Single file download" }, { x: 60, y: 55, label: "2", text: "All weights included" }, { x: 45, y: 80, label: "3", text: "Smaller total size" }] }, { name: "Apple SF", desc: "San Francisco is variable font enabling smooth weight transitions across their interfaces.", mockup: "sf-var", annotations: [{ x: 40, y: 35, label: "1", text: "Optical sizing axis" }, { x: 70, y: 55, label: "2", text: "Weight axis" }, { x: 25, y: 80, label: "3", text: "Width axis" }] }, { name: "Figma + Inter", desc: "Uses Inter as variable font allowing infinite weight precision in the interface.", mockup: "figma-var", annotations: [{ x: 35, y: 30, label: "1", text: "Weight: 100-900" }, { x: 65, y: 55, label: "2", text: "Any value like 450" }, { x: 50, y: 80, label: "3", text: "Smooth animations" }] }], practice: [{ title: "Variable Font Exploration", desc: "Visit v-fonts.com and experiment with different axes. See how properties affect letterforms." }, { title: "Implementation", desc: "Replace a static font with its variable equivalent. Compare file sizes. Try non-standard weights like 550." }] },
    { day: 20, title: "Web Font Performance", category: "Advanced", duration: "30 min", lesson: `<p>Custom fonts can devastate page performance if loaded poorly. Understanding font loading strategies ensures typography enhances rather than hinders UX.</p><h3>The Loading Problem</h3><ul><li><strong>FOIT:</strong> Flash of Invisible Text—text hidden until font loads</li><li><strong>FOUT:</strong> Flash of Unstyled Text—fallback shown, then swaps</li><li><strong>Layout shifts:</strong> When fonts swap, text can reflow</li></ul><h3>Optimization Strategies</h3><ul><li>font-display: swap—show fallback immediately</li><li>Preload critical fonts with &lt;link rel="preload"&gt;</li><li>Subset fonts—remove unused characters</li><li>Self-host—avoid third-party latency</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>The best font is worthless if it makes users wait. Prioritize loading performance, then choose fonts that work within those constraints.</p></div>`, examples: [{ name: "web.dev", desc: "Google's performance site uses system fonts for blazing speed, proving you don't always need custom fonts.", mockup: "webdev", annotations: [{ x: 30, y: 30, label: "1", text: "System font stack" }, { x: 60, y: 55, label: "2", text: "Zero font requests" }, { x: 45, y: 80, label: "3", text: "Instant rendering" }] }, { name: "CSS-Tricks", desc: "Preloads primary font and uses font-display: swap for graceful loading experience.", mockup: "csstricks-perf", annotations: [{ x: 40, y: 35, label: "1", text: "rel='preload'" }, { x: 70, y: 55, label: "2", text: "font-display: swap" }, { x: 25, y: 80, label: "3", text: "Subset to Latin" }] }, { name: "Smashing Magazine", desc: "Extensive font performance optimization documented in case study showing real-world impact.", mockup: "smashing", annotations: [{ x: 35, y: 30, label: "1", text: "Critical CSS inline" }, { x: 65, y: 55, label: "2", text: "Fonts loaded async" }, { x: 50, y: 80, label: "3", text: "50% faster LCP" }] }], practice: [{ title: "Performance Audit", desc: "Use Chrome DevTools Network tab to see how your fonts load. Note file sizes and load times." }, { title: "Optimization", desc: "Add font-display: swap and preload tags. Measure improvement with Lighthouse." }] },
    { day: 21, title: "Emotional Typography", category: "Advanced", duration: "30 min", lesson: `<p>Typography communicates emotion before users read a single word. Font choice, weight, spacing all convey personality.</p><h3>Emotional Associations</h3><ul><li><strong>Serif:</strong> Traditional, trustworthy, sophisticated</li><li><strong>Sans-serif:</strong> Modern, clean, tech-forward</li><li><strong>Rounded sans:</strong> Friendly, approachable, playful</li><li><strong>Geometric sans:</strong> Precise, minimal, contemporary</li><li><strong>Monospace:</strong> Technical, precise, code-related</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Your font choice makes a statement whether you intend it or not. A children's app in corporate serif feels wrong. Match typography to brand emotion.</p></div>`, examples: [{ name: "Headspace", desc: "Rounded, friendly typography makes meditation feel approachable, not intimidating.", mockup: "headspace", annotations: [{ x: 30, y: 30, label: "1", text: "Rounded sans-serif" }, { x: 60, y: 55, label: "2", text: "Soft, warm feeling" }, { x: 45, y: 80, label: "3", text: "Approachable tone" }] }, { name: "Stripe", desc: "Clean, geometric type says 'professional, modern, trustworthy'—perfect for financial services.", mockup: "stripe-emotion", annotations: [{ x: 40, y: 35, label: "1", text: "Geometric precision" }, { x: 70, y: 55, label: "2", text: "Technical confidence" }, { x: 25, y: 80, label: "3", text: "Trust through clarity" }] }, { name: "Mailchimp", desc: "Playful display typography mixed with clear UI type creates a brand that's friendly yet capable.", mockup: "mailchimp", annotations: [{ x: 35, y: 30, label: "1", text: "Fun display font" }, { x: 65, y: 55, label: "2", text: "Professional body" }, { x: 50, y: 80, label: "3", text: "Balanced personality" }] }], practice: [{ title: "Emotion Matching", desc: "Pick 5 brands (bank, toy store, fashion, startup, coffee shop). Choose fonts that match each personality." }, { title: "Mood Board", desc: "Create typography mood board for a fictional meditation app. Include fonts, sizes, spacing that convey calm." }] },
    { day: 22, title: "Typography for Mobile", category: "Advanced", duration: "30 min", lesson: `<p>Mobile typography requires specific considerations: smaller screens, varied viewing distances, touch targets.</p><h3>Mobile Guidelines</h3><ul><li>Minimum touch target: 44×44px for tappable text</li><li>Body text: 16px minimum, consider 17-18px</li><li>Line length: Mobile naturally constrains this</li><li>Thumb zones: Important text should be reachable</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Mobile users often read in challenging conditions: bright sunlight, moving vehicles. Typography must work in worst-case scenarios.</p></div>`, examples: [{ name: "Instagram", desc: "Uses system fonts for performance with clear hierarchy working at any size.", mockup: "instagram", annotations: [{ x: 30, y: 30, label: "1", text: "System fonts" }, { x: 60, y: 55, label: "2", text: "Thumb-friendly" }, { x: 45, y: 80, label: "3", text: "Clear hierarchy" }] }, { name: "Spotify", desc: "Bold headlines and clear hierarchy work whether glancing while walking or reading carefully.", mockup: "spotify-mobile", annotations: [{ x: 40, y: 35, label: "1", text: "Large touch targets" }, { x: 70, y: 55, label: "2", text: "High contrast" }, { x: 25, y: 80, label: "3", text: "Scannable lists" }] }, { name: "Uber", desc: "Typography optimized for quick scanning—large, clear, high contrast. Readable at arm's length.", mockup: "uber", annotations: [{ x: 35, y: 30, label: "1", text: "Extra large text" }, { x: 65, y: 55, label: "2", text: "Maximum contrast" }, { x: 50, y: 80, label: "3", text: "Glanceable info" }] }], practice: [{ title: "Sunlight Test", desc: "Take phone outside on bright day. Which apps are readable? What contrast levels work?" }, { title: "One-Thumb Navigation", desc: "Hold phone with one hand. Can you tap all text links? Is important content in thumb zone?" }] },
    { day: 23, title: "Typography in Dark Mode", category: "Advanced", duration: "30 min", lesson: `<p>Dark mode isn't just inverting colors. Typography needs different treatment: adjusted weights, modified contrast.</p><h3>Dark Mode Adjustments</h3><ul><li>Reduce weight: Light text on dark appears heavier</li><li>Soften contrast: #FFF on #000 is harsh, use off-whites</li><li>Adjust hierarchy: Color-based hierarchy may need revision</li><li>Test in low light: Dark mode is often used in dim environments</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>The 'halation' effect makes light text appear to glow and spread. Reducing font weight or contrast counteracts this.</p></div>`, examples: [{ name: "Twitter/X", desc: "Multiple dark modes (dim, lights out) with carefully adjusted text colors for each darkness level.", mockup: "twitter-dark", annotations: [{ x: 30, y: 30, label: "1", text: "Dim: #15202B" }, { x: 60, y: 55, label: "2", text: "Lights out: #000" }, { x: 45, y: 80, label: "3", text: "Text adapts to each" }] }, { name: "Slack", desc: "Dark mode uses noticeably lighter text weights and adjusted colors, not simple inversion.", mockup: "slack-dark", annotations: [{ x: 40, y: 35, label: "1", text: "Reduced weight" }, { x: 70, y: 55, label: "2", text: "Softer white (#E8E8E8)" }, { x: 25, y: 80, label: "3", text: "Adjusted hierarchy" }] }, { name: "GitHub", desc: "Dark mode maintains readability of code and documentation with careful syntax highlighting.", mockup: "github-dark", annotations: [{ x: 35, y: 30, label: "1", text: "Dimmed background" }, { x: 65, y: 55, label: "2", text: "Balanced code colors" }, { x: 50, y: 80, label: "3", text: "Readable in low light" }] }], practice: [{ title: "Dark Mode Comparison", desc: "Switch an app to dark mode. Is text same weight? Same color relationships? Note every difference." }, { title: "Design Both Modes", desc: "Create a card in light and dark mode. Don't just invert—adjust weights and colors for each." }] },
    { day: 24, title: "Pairing Typefaces", category: "Advanced", duration: "30 min", lesson: `<p>Pairing fonts creates visual interest and clear hierarchy. But bad pairings create conflict and confusion.</p><h3>Pairing Strategies</h3><ul><li><strong>Contrast:</strong> Pair clearly different fonts (serif headline + sans body)</li><li><strong>Complement:</strong> Similar characteristics but different styles</li><li><strong>Superfamily:</strong> One typeface family with serif and sans variants</li></ul><h3>What to Avoid</h3><ul><li>Fonts too similar (two geometric sans-serifs)</li><li>More than 2-3 typefaces per project</li><li>Clashing moods (playful + corporate)</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>The safest pairing is one font in multiple weights. Only add a second font if it serves a clear purpose.</p></div>`, examples: [{ name: "Medium", desc: "Pairs custom sans-serif for UI with Charter (serif) for articles. Clear purpose: UI vs reading.", mockup: "medium-pair", annotations: [{ x: 30, y: 30, label: "1", text: "Sans for navigation" }, { x: 60, y: 55, label: "2", text: "Serif for articles" }, { x: 45, y: 80, label: "3", text: "Clear separation" }] }, { name: "Dropbox", desc: "Sharp Grotesk for headlines, Atlas Grotesk for body—same category but distinct enough for hierarchy.", mockup: "dropbox", annotations: [{ x: 40, y: 35, label: "1", text: "Sharp: display use" }, { x: 70, y: 55, label: "2", text: "Atlas: body text" }, { x: 25, y: 80, label: "3", text: "Both grotesque family" }] }, { name: "Squarespace", desc: "Templates demonstrate masterful pairing—each shows how combinations create different moods.", mockup: "squarespace-pair", annotations: [{ x: 35, y: 30, label: "1", text: "Contrasting pairs" }, { x: 65, y: 55, label: "2", text: "Mood matching" }, { x: 50, y: 80, label: "3", text: "Clear hierarchy" }] }], practice: [{ title: "Pairing Exercise", desc: "Choose serif and sans-serif that pair well. Design a simple page. Swap one—does it still work?" }, { title: "One-Font Challenge", desc: "Design complete landing page using only Inter. Use weights and sizes for all hierarchy." }] },
    { day: 25, title: "Typography Animation", category: "Advanced", duration: "30 min", lesson: `<p>Animated typography can delight and inform, but poor animation distracts. Motion should have purpose.</p><h3>Appropriate Animation</h3><ul><li>Loading states: Subtle shimmer indicates content coming</li><li>State changes: Text transformations communicate action</li><li>Emphasis: Brief highlight draws attention</li><li>Transitions: Smooth size/weight changes between states</li></ul><h3>Principles</h3><ul><li>Subtle is better: Text should be read, not watched</li><li>Brief duration: 150-300ms for most animations</li><li>Respect reduced motion: Honor prefers-reduced-motion</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>If users notice your typography animation, it might be too much. The best animation is felt but not consciously observed.</p></div>`, examples: [{ name: "Stripe", desc: "Homepage headlines use subtle animation to draw attention without distraction.", mockup: "stripe-anim", annotations: [{ x: 30, y: 30, label: "1", text: "Subtle fade-in" }, { x: 60, y: 55, label: "2", text: "Scroll-triggered" }, { x: 45, y: 80, label: "3", text: "Reduced motion: static" }] }, { name: "Apple", desc: "Product pages use scrolling text animations that reveal information progressively.", mockup: "apple-anim", annotations: [{ x: 40, y: 35, label: "1", text: "Scroll-driven reveal" }, { x: 70, y: 55, label: "2", text: "Narrative building" }, { x: 25, y: 80, label: "3", text: "Performance optimized" }] }, { name: "Linear", desc: "Smooth state transitions on issue status text make updates feel responsive.", mockup: "linear-anim", annotations: [{ x: 35, y: 30, label: "1", text: "Status transitions" }, { x: 65, y: 55, label: "2", text: "150ms duration" }, { x: 50, y: 80, label: "3", text: "Eased timing" }] }], practice: [{ title: "Purposeful Animation", desc: "Add animation to text element. Ask: what does this communicate? If you can't answer, remove it." }, { title: "Variable Font Animation", desc: "Using variable font, animate weight on hover (400→700). Use transition timing to feel smooth." }] },
    { day: 26, title: "Typography for E-commerce", category: "Applications", duration: "30 min", lesson: `<p>E-commerce typography must showcase products, communicate value, build trust, and guide toward purchase.</p><h3>E-commerce Priorities</h3><ul><li>Product titles: Scannable, clear, consistent</li><li>Prices: Prominent, clear currency formatting</li><li>Reviews: Trustworthy presentation</li><li>CTAs: Clear call-to-action text</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>In e-commerce, typography directly affects revenue. A/B tests consistently show improved readability increases conversion rates.</p></div>`, examples: [{ name: "Apple Store", desc: "Clean product typography with consistent pricing format. Product names clear; specs use smaller text.", mockup: "apple-store", annotations: [{ x: 30, y: 30, label: "1", text: "Product names bold" }, { x: 60, y: 55, label: "2", text: "Prices prominent" }, { x: 45, y: 80, label: "3", text: "Specs secondary" }] }, { name: "Amazon", desc: "Dense but scannable—price always prominent, titles consistent, reviews visible.", mockup: "amazon", annotations: [{ x: 40, y: 35, label: "1", text: "Price: largest, bold" }, { x: 70, y: 55, label: "2", text: "Title: consistent length" }, { x: 25, y: 80, label: "3", text: "Reviews: high visibility" }] }, { name: "Shopify Themes", desc: "Best themes show how to balance brand personality with conversion-focused typography.", mockup: "shopify-themes", annotations: [{ x: 35, y: 30, label: "1", text: "Clear CTAs" }, { x: 65, y: 55, label: "2", text: "Trust signals" }, { x: 50, y: 80, label: "3", text: "Scannable cards" }] }], practice: [{ title: "Product Card Audit", desc: "Compare product cards from 5 e-commerce sites. Note title treatment, price styling, handling of long text." }, { title: "Checkout Flow", desc: "Go through checkout and note every piece of text. Is hierarchy clear? Do you always know what to do?" }] },
    { day: 27, title: "Typography for Editorial", category: "Applications", duration: "30 min", lesson: `<p>Editorial typography optimizes for extended reading. Articles require different considerations than UI.</p><h3>Long-Form Optimization</h3><ul><li>Consider serif: Often more comfortable for extended reading</li><li>Larger body: 18-21px for articles vs 16px for UI</li><li>Generous line height: 1.6-1.8 reduces eye strain</li><li>Strict line length: Never exceed 75 characters</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Test editorial typography by reading for 10+ minutes. If eyes feel strained or you lose your place, something needs adjustment.</p></div>`, examples: [{ name: "New York Times", desc: "Masterful hierarchy: headline, deck, byline, body, pull quotes. Each element clearly defined.", mockup: "nyt-editorial", annotations: [{ x: 30, y: 30, label: "1", text: "Cheltenham headlines" }, { x: 60, y: 55, label: "2", text: "Georgia body" }, { x: 45, y: 80, label: "3", text: "Clear hierarchy" }] }, { name: "Substack", desc: "Simple but effective: generous spacing, comfortable width, clear hierarchy for newsletters.", mockup: "substack-ed", annotations: [{ x: 40, y: 35, label: "1", text: "18px body text" }, { x: 70, y: 55, label: "2", text: "~600px width" }, { x: 25, y: 80, label: "3", text: "1.7 line-height" }] }, { name: "Stratechery", desc: "Text-focused design puts all emphasis on readability. Proves flashy design isn't needed.", mockup: "stratechery", annotations: [{ x: 35, y: 30, label: "1", text: "Minimal design" }, { x: 65, y: 55, label: "2", text: "Focus on content" }, { x: 50, y: 80, label: "3", text: "Perfect readability" }] }], practice: [{ title: "Long Reading Test", desc: "Read article on Medium, then news site, for 10 minutes each. Which is more comfortable? Analyze why." }, { title: "Article Design", desc: "Design blog post template with headline, subheadings, body, pull quote, caption. Test with real content." }] },
    { day: 28, title: "Typography for Apps", category: "Applications", duration: "30 min", lesson: `<p>App typography balances information density with usability. Apps are used repeatedly—consistency is critical.</p><h3>App Typography Characteristics</h3><ul><li>Efficiency: Users completing tasks, not reading for pleasure</li><li>Scannability: Information found instantly</li><li>Consistency: Same patterns build confidence</li><li>Touch targets: Interactive text must be tappable</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>App typography should be invisible when working well. Users should never think about text—only the task they're accomplishing.</p></div>`, examples: [{ name: "Slack", desc: "Dense information organized through consistent typography patterns. Navigation, content, meta clearly differentiated.", mockup: "slack-app", annotations: [{ x: 30, y: 30, label: "1", text: "Consistent patterns" }, { x: 60, y: 55, label: "2", text: "Clear zones" }, { x: 45, y: 80, label: "3", text: "Scannable lists" }] }, { name: "Notion", desc: "Flexible typography adapting to user content while maintaining underlying consistency.", mockup: "notion-app", annotations: [{ x: 40, y: 35, label: "1", text: "Adaptable styles" }, { x: 70, y: 55, label: "2", text: "Consistent base" }, { x: 25, y: 80, label: "3", text: "User-friendly" }] }, { name: "Things", desc: "Minimalist task management where typography is the primary design element.", mockup: "things", annotations: [{ x: 35, y: 30, label: "1", text: "Typography-first" }, { x: 65, y: 55, label: "2", text: "Minimal chrome" }, { x: 50, y: 80, label: "3", text: "Focus on content" }] }], practice: [{ title: "App Typography Audit", desc: "Pick app you use daily. Document every text style. How many unique styles? Could any be consolidated?" }, { title: "Redesign Exercise", desc: "Take screen from app with poor typography. Redesign using proper hierarchy and consistent styles." }] },
    { day: 29, title: "Typography Testing & QA", category: "Applications", duration: "30 min", lesson: `<p>Typography can break in countless ways. Testing catches issues before users do.</p><h3>Testing Checklist</h3><ul><li>Font loading: Does page work if custom fonts fail?</li><li>Zoom levels: Test at 100%, 150%, 200%</li><li>Content extremes: Very short and very long strings</li><li>Localization: German (long), Chinese (short), RTL</li><li>Dark mode: All text visible and readable?</li><li>Accessibility: Screen reader announces correctly?</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>Real content breaks designs that worked with placeholder text. Always test with actual, varied content.</p></div>`, examples: [{ name: "Polypane", desc: "Browser specifically for testing, includes built-in tools for checking text at various sizes.", mockup: "polypane", annotations: [{ x: 30, y: 30, label: "1", text: "Multi-viewport" }, { x: 60, y: 55, label: "2", text: "Accessibility panel" }, { x: 45, y: 80, label: "3", text: "Responsive testing" }] }, { name: "Figma Tokens", desc: "Allows testing typography tokens across components to ensure consistency before development.", mockup: "figma-tokens", annotations: [{ x: 40, y: 35, label: "1", text: "Token preview" }, { x: 70, y: 55, label: "2", text: "Batch updates" }, { x: 25, y: 80, label: "3", text: "Consistency check" }] }, { name: "BrowserStack", desc: "Cross-browser testing reveals how fonts render differently across platforms and browsers.", mockup: "browserstack", annotations: [{ x: 35, y: 30, label: "1", text: "Real devices" }, { x: 65, y: 55, label: "2", text: "Font rendering" }, { x: 50, y: 80, label: "3", text: "Cross-platform" }] }], practice: [{ title: "Break Your Design", desc: "Take a component and try to break it: longest possible text, smallest viewport, font loading failure." }, { title: "Accessibility Test", desc: "Enable screen reader and navigate your interface. Is all text announced correctly?" }] },
    { day: 30, title: "Capstone: Build a Type System", category: "Capstone", duration: "30 min", lesson: `<p>Congratulations on reaching Day 30! Today, synthesize everything by creating a complete typography system.</p><h3>Your Type System Should Include</h3><ol><li>Font selection: Primary and secondary fonts with rationale</li><li>Type scale: 6-8 sizes based on mathematical ratio</li><li>Style definitions: Semantic names with all properties</li><li>Responsive behavior: How styles adapt across breakpoints</li><li>Color & contrast: Text colors passing accessibility</li><li>Documentation: Usage guidelines for each style</li><li>Implementation: CSS custom properties or design tokens</li></ol><h3>Deliverables</h3><ul><li>Documented type system in Figma or code</li><li>Example components demonstrating the system</li><li>Sample page using only your system styles</li></ul><div class="key-insight"><div class="key-insight-label">Key Insight</div><p>A good type system is one you'll actually use. Keep it simple enough to remember, comprehensive enough to cover real needs.</p></div>`, examples: [{ name: "Your Portfolio", desc: "Add this type system to your portfolio. It demonstrates systematic thinking and practical design skills.", mockup: "portfolio", annotations: [{ x: 30, y: 30, label: "1", text: "Document decisions" }, { x: 60, y: 55, label: "2", text: "Show components" }, { x: 45, y: 80, label: "3", text: "Include rationale" }] }, { name: "Open Source It", desc: "Consider sharing your system on GitHub. Contributing to design community reinforces expertise.", mockup: "opensource", annotations: [{ x: 40, y: 35, label: "1", text: "README with usage" }, { x: 70, y: 55, label: "2", text: "Token files" }, { x: 25, y: 80, label: "3", text: "Example code" }] }, { name: "Apply It", desc: "Use this system in your next project. Real-world application is the true test of a good system.", mockup: "realworld", annotations: [{ x: 35, y: 30, label: "1", text: "Test in production" }, { x: 65, y: 55, label: "2", text: "Iterate on feedback" }, { x: 50, y: 80, label: "3", text: "Refine over time" }] }], practice: [{ title: "Complete Type System", desc: "Build full type system: 1 font family, 6 sizes, 3 weights, line heights. Document every decision. Export as CSS custom properties." }, { title: "Design Landing Page", desc: "Using ONLY your type system, design complete landing page: hero, features, testimonials, footer. If you need to break rules, revise the system." }] }
];

// Week structure for calendar view
const weeks = [
    { num: 1, title: "Fundamentals", days: [1, 2, 3, 4, 5] },
    { num: 2, title: "Core Concepts", days: [6, 7, 8, 9, 10] },
    { num: 3, title: "Systems & Responsive", days: [11, 12, 13, 14, 15] },
    { num: 4, title: "Advanced Typography", days: [16, 17, 18, 19, 20] },
    { num: 5, title: "Practical Skills", days: [21, 22, 23, 24, 25] },
    { num: 6, title: "Applications & Capstone", days: [26, 27, 28, 29, 30] }
];
