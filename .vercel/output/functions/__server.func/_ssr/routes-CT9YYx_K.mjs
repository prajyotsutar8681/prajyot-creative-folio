import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { _ as ChartColumn, a as Phone, b as ArrowDown, c as MapPinned, d as MailCheck, f as Linkedin, g as CodeXml, h as Download, i as ScanSearch, l as MapPin, m as FileSearch, n as Sparkles, o as MicVocal, p as Github, r as Send, s as Menu, t as X, u as Mail, v as BrainCircuit, y as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CT9YYx_K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			portfolio: "bg-primary text-primary-foreground border border-primary hover:bg-accent hover:border-accent",
			portfolioOutline: "border border-border/60 bg-transparent text-foreground hover:bg-foreground hover:text-background"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-12 rounded-none px-6 text-xs uppercase font-bold",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
function InterviewVisual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "visual-shell visual-interview",
		"aria-label": "InterviewVerse AI interface visualization",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "visual-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "visual-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), " InterviewVerse"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "live-pill",
				children: "AI READY"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "interview-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "interview-main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "visual-kicker",
					children: "TODAY'S SESSION"
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Frontend Engineer" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "question-line",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MicVocal, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Tell me about a complex product you shipped." })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "audio-wave",
					children: Array.from({ length: 18 }).map((_, index) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("i", { style: { height: `${20 + index % 6 * 9}%` } }, index))
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "visual-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02:18" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Analyze response" })]
				})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "visual-sidebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "score-ring",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "86" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI SCORE" })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Strong clarity" }), "Structure is concise"] })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CodeXml, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Code review" }), "2 suggestions ready"] })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Resume fit" }), "High role alignment"] })]
				})
				]
			})]
		})]
	});
}
function ReachFoundryVisual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "visual-shell visual-reach",
		"aria-label": "ReachFoundry AI outreach interface visualization",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "visual-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "visual-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), " ReachFoundry"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "outreach-pill",
				children: "CLIENT-SIDE ML"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "reach-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reach-main",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "visual-kicker",
					children: "SEMANTIC FOUNDER MATCH"
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "40+ Startup Founders" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "founder-rows",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["EMBEDDINGS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "MiniLM-L6-v2" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["RESUME PARSER ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "PDF.js" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["FALLBACK ENGINE ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "TF-IDF Cosine" })] })
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "visual-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SANDBOX SAFE-MODE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Export JSON / CSV" })]
				})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reach-sidebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Fact-grounded composer" }), "Multi-angle outreach drafts"] })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSearch, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "DNS MX & pattern check" }), "Interactive email verification"] })]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mini-feedback",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrainCircuit, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "localStorage CRM" }), "Multi-stage pipeline tracker"] })]
				})
				]
			})]
		})]
	});
}
function MriVisual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "visual-shell visual-mri",
		"aria-label": "MRI analysis research interface visualization",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "visual-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "visual-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanSearch, {}), " MRI Analysis Lab"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "research-pill",
				children: "RESEARCH SYSTEM"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mri-grid",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mri-scan",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "scan-orbit" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "heat-region" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GRAD-CAM OVERLAY" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mri-result",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "visual-kicker",
					children: "MODEL OUTPUT"
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Prediction result" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "confidence",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Class confidence" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "93%" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {}) })
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "model-rows",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CNN MODEL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "88%" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["HYBRID MODEL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "93%" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["API STATUS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "200 OK" })] })
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Explainability view and image morphology are shown alongside model output." })
				]
			})]
		})]
	});
}
function AadhaarVisual() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "visual-shell visual-data",
		"aria-label": "Aadhaar demographic analytics dashboard visualization",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "visual-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "visual-brand",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPinned, {}), " Adoption Monitor"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "data-pill",
				children: "UIDAI HACKATHON 2025"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "data-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "data-summary",
				children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "visual-kicker",
					children: "ENROLLMENT OVERVIEW"
				}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Growth & demographic signals" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "india-map",
					children: [
						"IN",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "map-dot one" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "map-dot two" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "map-dot three" })
					]
				})
				]
			}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chart-panel",
				children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chart-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Adoption trend" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {})]
				}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "bar-chart",
					children: [
						42,
						58,
						48,
						72,
						64,
						86,
						77,
						94
					].map((h, i) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("i", { style: { height: `${h}%` } }, i))
				}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chart-labels",
					children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "JAN" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "APR" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AUG" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DEC" })
					]
				})
				]
			}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "metric-stack",
				children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "DEMOGRAPHIC GROUPS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "04" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "DATA PIPELINE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "ETL" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "INSIGHT LAYER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "BI" })] })
				]
			})
			]
		})]
	});
}
var links = {
	github: "https://github.com/prajyotsutar8681",
	linkedin: "https://www.linkedin.com/in/prajyot-sutar-010027334/",
	email: "mailto:prajyotsutar8681@gmail.com?subject=Let%27s%20Connect",
	emailCompose: "https://mail.google.com/mail/?view=cm&fs=1&to=prajyotsutar8681@gmail.com&su=Let%27s%20Connect",
	phone: "tel:+918275502257",
	interviewVerse: "https://interview-verse-ai-taupe.vercel.app/",
	reachFoundry: "https://founder-scout-india.vercel.app/",
	portfolio: "https://prajyot-portfolio-five.vercel.app/"
};
var projects = [
	{
		number: "01",
		slug: "interviewverse",
		title: "InterviewVerse AI",
		category: "AI PRODUCT / FULL-STACK DEVELOPMENT",
		description: "An AI-powered preparation platform for HR and technical interviews, coding challenges, resume analysis, and personalized career roadmaps.",
		role: "Full-stack product engineering, AI integration & interface design",
		stack: [
			"React",
			"TypeScript",
			"Node.js",
			"Express.js",
			"Gemini AI",
			"Supabase"
		],
		features: [
			"AI-generated interviews",
			"Coding challenges",
			"Resume analysis",
			"AI code review"
		],
		live: links.interviewVerse,
		github: links.github
	},
	{
		number: "02",
		slug: "reachfoundry",
		title: "ReachFoundry",
		category: "AI OUTREACH / CLIENT-SIDE ML",
		description: "A zero-API-key, client-side AI outreach platform that parses candidate resumes and semantically ranks 40+ Indian startup founders with a fact-grounded cold email composer and CRM tracker.",
		role: "Client-side ML ranking, email composer, verification & CRM workflow",
		stack: [
			"React",
			"TypeScript",
			"Vite",
			"TanStack Router",
			"Transformers.js",
			"PDF.js"
		],
		features: [
			"In-browser MiniLM-L6-v2 & TF-IDF ranking",
			"Fact-grounded cold email composer",
			"Email pattern & DNS MX verification insights",
			"localStorage CRM pipeline & JSON/CSV export"
		],
		live: links.reachFoundry,
		github: links.github
	},
	{
		number: "03",
		slug: "brain-tumor",
		title: "Brain Tumor MRI Analysis",
		category: "AI / COMPUTER VISION / MACHINE LEARNING",
		description: "A research-oriented MRI classification system using CNN and hybrid ML models, with explainability and a documented prediction API.",
		role: "Model development, API engineering & explainability workflow",
		stack: [
			"Python",
			"FastAPI",
			"CNN",
			"Computer Vision",
			"Grad-CAM",
			"Scikit-learn"
		],
		features: [
			"Four-class inference",
			"Grad-CAM views",
			"Prediction history",
			"Swagger / OpenAPI"
		],
		live: void 0,
		github: links.github
	},
	{
		number: "04",
		slug: "aadhaar",
		title: "Aadhaar Adoption & Usage Monitor",
		category: "UIDAI HACKATHON / DATA ANALYTICS",
		description: "An analytics platform for exploring large-scale enrollment and demographic datasets through trends, growth metrics, and decision-support dashboards.",
		role: "Data analysis, ETL & dashboard development",
		stack: [
			"Python",
			"SQL",
			"Power BI",
			"Data Analysis",
			"ETL",
			"Statistics"
		],
		features: [
			"Demographic analysis",
			"Growth metrics",
			"Trend analysis",
			"Interactive dashboards"
		],
		live: void 0,
		github: links.github
	}
];
var skills = [
	{
		label: "Languages",
		items: [
			"Python",
			"C",
			"C++",
			"JavaScript",
			"SQL"
		]
	},
	{
		label: "Frameworks & Libraries",
		items: [
			"React",
			"Node.js",
			"Express.js",
			"Pandas",
			"NumPy",
			"PyTorch",
			"FastAPI"
		]
	},
	{
		label: "Tools & Platforms",
		items: [
			"Git",
			"GitHub",
			"VS Code",
			"Power BI",
			"Linux",
			"Vercel",
			"Supabase"
		]
	},
	{
		label: "Concepts",
		items: [
			"Machine Learning",
			"Deep Learning",
			"REST APIs",
			"Data Structures & Algorithms"
		]
	}
];
var experience = [{
	number: "01",
	role: "AI Software Developer Intern",
	company: "TechSpot Infotech LLP, Sangli",
	date: "Aug 2026 — Sep 2026",
	summary: "Developed a four-class Brain Tumor MRI Classification System and FastAPI workflows for image upload, authentication, prediction, history, and inference.",
	facts: [
		"88% CNN accuracy",
		"93% hybrid model performance",
		"~30% faster API testing & debugging"
	]
}, {
	number: "02",
	role: "Web Development Intern",
	company: "Vinayak IT Solutions, Kolhapur",
	date: "Jul 2024 — Aug 2024",
	summary: "Built responsive pages and reusable interfaces with a four-person development team, delivering two client projects on schedule.",
	facts: [
		"5+ responsive pages",
		"2 client projects",
		"20% load-speed improvement"
	]
}];
var navItems = [
	["Work", "#work"],
	["About", "#about"],
	["Experience", "#experience"],
	["Skills", "#skills"],
	["Contact", "#contact"]
];
var process = [
	[
		"01",
		"Understand",
		"Find the real problem, user, and constraints."
	],
	[
		"02",
		"Design",
		"Shape the architecture, experience, and technical approach."
	],
	[
		"03",
		"Build",
		"Develop the interface, APIs, data flows, and models."
	],
	[
		"04",
		"Test",
		"Evaluate behavior, performance, and model output."
	],
	[
		"05",
		"Ship",
		"Deploy, observe, and keep improving."
	]
];
function useReveal() {
	(0, import_react.useEffect)(() => {
		const nodes = document.querySelectorAll("[data-reveal]");
		const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: .14 });
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);
}
function SectionLabel({ number, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-label",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children })]
	});
}
function ExternalButton({ href, children, download }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		asChild: true,
		variant: "portfolioOutline",
		size: "lg",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href,
			target: download ? void 0 : "_blank",
			rel: download ? void 0 : "noopener noreferrer",
			title: download ? void 0 : "Opens in a new tab",
			download: download ? "Resume_Prajyot_Sutar.pdf" : void 0,
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
		})
	});
}
function Portfolio() {
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	const progressRef = (0, import_react.useRef)(null);
	useReveal();
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			setScrolled(window.scrollY > 40);
			const total = document.documentElement.scrollHeight - window.innerHeight;
			if (progressRef.current) progressRef.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "portfolio-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "scroll-progress",
			ref: progressRef
		}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: `site-header ${scrolled ? "is-scrolled" : ""}`,
			children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "wordmark",
				href: "#top",
				"aria-label": "Prajyot Sutar — back to top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "PRAJYOT SUTAR" })]
			}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "desktop-nav",
				"aria-label": "Primary navigation",
				children: navItems.map(([label, href]) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("a", {
					href,
					children: label
				}, href))
			}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				className: "header-cta",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#contact",
					children: ["Let's talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
				})
			}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "menu-button",
				"aria-label": menuOpen ? "Close menu" : "Open menu",
				"aria-expanded": menuOpen,
				onClick: () => setMenuOpen(!menuOpen),
				children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
			})
			]
		}),
			menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "mobile-nav",
				"aria-label": "Mobile navigation",
				children: navItems.map(([label, href], index) => /* @__PURE__ */(0, import_jsx_runtime.jsxs)("a", {
					href,
					onClick: () => setMenuOpen(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), label]
				}, href))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero dark-section",
					"aria-labelledby": "hero-title",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-grid" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-copy",
						children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow hero-reveal delay-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Open to software development opportunities"]
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							id: "hero-title",
							className: "hero-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hero-reveal delay-2",
								children: "AI & FULL-STACK"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hero-reveal delay-3 accent-text",
								children: "DEVELOPER"
							})]
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-summary hero-reveal delay-4",
							children: "Building intelligent applications, machine learning systems, and practical software experiences that solve real problems."
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions hero-reveal delay-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "portfolio",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#work",
									children: ["View my work ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "portfolioOutline",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contact",
									children: ["Let's connect ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							})]
						})
						]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-portrait hero-reveal delay-3",
						children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "portrait-ring" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "portrait-frame",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/prajyot-headshot.jpg",
								alt: "Prajyot Sutar",
								fetchPriority: "high"
							})
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "portrait-index",
							children: "CSE / 2027"
						})
						]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-meta hero-reveal delay-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), " Maharashtra, India"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#statement",
							children: ["Scroll to explore ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})]
						})]
					})
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "statement",
					className: "statement-section light-section",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "01",
						children: "Positioning"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "statement-layout",
						"data-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							children: [
								"I BUILD SOFTWARE",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"THAT TURNS ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "COMPLEX" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"PROBLEMS INTO",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"USEFUL EXPERIENCES."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							children: [
								"I work across ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "AI" }),
								", machine learning, full-stack development, data, and APIs — connecting intelligent systems to products people can actually use."
							]
						})]
					})]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "work",
					className: "work-section dark-section",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "02",
						children: "Selected work"
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading",
						"data-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							children: [
								"THINGS I'VE BUILT,",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "EXPERIMENTED WITH" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"AND SHIPPED."
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Four projects that show how I move between product engineering, applied AI, and data." })]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "projects-list",
						children: projects.map((project, index) => /* @__PURE__ */(0, import_jsx_runtime.jsxs)("article", {
							className: `project-block ${index % 2 === 1 ? "project-reverse" : ""}`,
							"data-reveal": true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "project-visual",
								children: project.slug === "interviewverse" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InterviewVisual, {}) : project.slug === "reachfoundry" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReachFoundryVisual, {}) : project.slug === "brain-tumor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MriVisual, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AadhaarVisual, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-info",
								children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "project-number",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.number }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.category })]
								}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: project.title }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "project-description",
									children: project.description
								}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "project-role",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MY CONTRIBUTION" }), project.role]
								}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "tag-list",
									children: project.stack.map((item) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", { children: item }, item))
								}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "project-links",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalButton, {
										href: project.github,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {}), " GitHub"]
									}), project.live && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalButton, {
										href: project.live,
										children: "Live demo"
									})]
								}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "project-details",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", { children: ["Explore project details ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: "Key features" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: project.features.map((feature) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("li", { children: feature }, feature)) })] })]
								})
								]
							})]
						}, project.slug))
					})
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "impact-section accent-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Built with measurable impact"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "impact-grid",
							children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "04" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
									children: [
										"Featured",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"projects"
									]
								})]
							}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
									children: [
										"Software",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"internships"
									]
								})]
							}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "93%" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
									children: [
										"Hybrid model",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"performance"
									]
								})]
							}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "2025" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
									children: [
										"UIDAI",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"Hackathon"
									]
								})]
							})
							]
						})]
					})
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "about",
					className: "about-section light-section",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "03",
						children: "About me"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-layout",
						"data-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "about-image",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/prajyot-headshot.jpg",
								alt: "Portrait of Prajyot Sutar",
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								children: [
									"BASED IN",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"MAHARASHTRA"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "about-copy",
							children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								children: [
									"GET TO",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "KNOW ME." })
								]
							}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "about-lead",
								children: "I'm Prajyot Prashant Sutar, a final-year Computer Science Engineering student focused on AI, machine learning, and full-stack software development."
							}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I enjoy turning ideas into working products and building systems that combine intelligent models with practical software engineering." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "about-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalButton, {
									href: "/Resume_Prajyot_Sutar.pdf",
									children: "View resume"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalButton, {
									href: "/Resume_Prajyot_Sutar.pdf",
									download: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), " Download"]
								})]
							})
							]
						})]
					})]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "skills",
					className: "skills-section dark-section",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "04",
						children: "Technical toolkit"
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "skills-heading",
						"data-reveal": true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							children: [
								"TOOLS I USE",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"TO ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BUILD & SHIP." })
							]
						})
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "skills-list",
						"data-reveal": true,
						children: skills.map((group, index) => /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
							className: "skill-row",
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: group.label }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: group.items.map((skill) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("b", { children: skill }, skill)) })
							]
						}, group.label))
					})
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id: "experience",
					className: "experience-section light-section",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "05",
						children: "Experience"
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "experience-title",
						"data-reveal": true,
						children: [
							"LEARNING BY",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "BUILDING." })
						]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "experience-list",
						children: experience.map((item) => /* @__PURE__ */(0, import_jsx_runtime.jsxs)("article", {
							"data-reveal": true,
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "exp-number",
								children: item.number
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "exp-main",
								children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.date }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.role }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: item.company }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.summary })
								]
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "exp-facts",
								children: item.facts.map((fact) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("span", { children: fact }, fact))
							})
							]
						}, item.number))
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "credentials-grid",
						"data-reveal": true,
						children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Education"
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "B.Tech in Computer Science Engineering" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Government College of Engineering, Kolhapur · June 2027" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "CGPA 7.5" })
							]
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Certifications"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Software Engineering Job Simulation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Walmart Global Tech" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["AI Tools Expert ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "be10X" })] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Power BI Data Visualization ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Office Masters" })] })
								]
							})]
						}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Beyond the code"
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "UIDAI Hackathon 2025" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Built an analytics platform for Aadhaar adoption and demographic datasets." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Active LeetCode practitioner" })
							]
						})
						]
					})
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "process-section dark-section",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionLabel, {
						number: "06",
						children: "Working process"
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "process-heading",
						"data-reveal": true,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							children: [
								"HOW I",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BUILD." })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A practical loop from ambiguity to a product in the hands of users." })]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "process-list",
						children: process.map(([number, title, body]) => /* @__PURE__ */(0, import_jsx_runtime.jsxs)("div", {
							"data-reveal": true,
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
							]
						}, number))
					})
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "philosophy-section light-section",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "A working philosophy"
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
						"data-reveal": true,
						children: [
							"GOOD SOFTWARE ISN'T JUST ABOUT WRITING CODE.",
							" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "IT'S ABOUT SOLVING THE RIGHT PROBLEM." })
						]
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I enjoy working at the intersection of AI and software engineering — building systems that are technically meaningful and genuinely useful." })
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "contact",
					className: "contact-section accent-section",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-reveal": true,
						children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Available for SDE opportunities"
						}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							children: [
								"HAVE AN IDEA?",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LET'S BUILD IT." })
							]
						}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Whether you're looking for a software developer, AI builder, or someone who enjoys turning difficult problems into working products — let's talk." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "contact-actions",
							children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "portfolio",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: links.emailCompose,
									target: "_blank",
									rel: "noopener noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {}), " Email me"]
								})
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalButton, {
								href: links.linkedin,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {}), " LinkedIn"]
							}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ExternalButton, {
								href: links.github,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Github, {}), " GitHub"]
							})
							]
						}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "direct-contact",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: links.email,
								children: "prajyotsutar8681@gmail.com"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: links.phone,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {}), " +91 8275502257"]
							})]
						})
						]
					})
				})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "site-footer dark-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI & FULL-STACK DEVELOPER" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						children: ["Back to top ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					children: [
						"PRAJYOT",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "SUTAR" })
					]
				}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-bottom",
					children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Prajyot Sutar" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						children: navItems.map(([label, href]) => /* @__PURE__ */(0, import_jsx_runtime.jsx)("a", {
							href,
							children: label
						}, href))
					}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: links.github,
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["GitHub", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: " (opens in a new tab)"
							})]
						}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: links.linkedin,
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["LinkedIn", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: " (opens in a new tab)"
							})]
						}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: links.email,
							children: "Email"
						})
						]
					})
					]
				})
				]
			})
		]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portfolio, {});
}
//#endregion
export { Index as component };
