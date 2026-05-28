import {
	TypeScript,
	JavaScript,
	Python,
	Go,
	NodeJs,
	ExpressJsDark,
	FastAPI,
	Django,
	React as ReactIcon,
	TailwindCSS,
	MongoDB,
	PostgreSQL,
	Redis,
	AWS,
	Cloudflare,
	Electron,
	ReactQuery,
} from "developer-icons";

export const ICON_MAP = {
	TypeScript: <TypeScript size={18} />,
	JavaScript: <JavaScript size={18} />,
	Python: <Python size={18} />,
	Golang: <Go size={18} />,
	SQL: <img src="/sql.png" width={18} height={18} className="shrink-0" />,
	"Node.js": <NodeJs size={18} />,
	Express: <ExpressJsDark size={18} />,
	FastAPI: <FastAPI size={18} />,
	"Gin (Go)": <Go size={18} />,
	Django: <Django size={18} />,
	"Frappe / ERPNext": (
		<img src="/frappe.png" width={18} height={18} className="shrink-0" />
	),
	"Socket.io": (
		<img src="/socket_io.svg" width={18} height={18} className="shrink-0" />
	),
	React: <ReactIcon size={18} />,
	Zustand: (
		<img src="/zustand.svg" width={18} height={18} className="shrink-0" />
	),
	"TanStack Query": <ReactQuery size={18} />,
	"Tailwind CSS": <TailwindCSS size={18} />,
	"D3.js": (
		<img
			src="/d3.png"
			width={18}
			height={18}
			className="shrink-0 rounded-[3px]"
		/>
	),
	Plotly: (
		<img src="/plotly.svg" width={18} height={18} className="shrink-0" />
	),
	Leaflet: (
		<img src="/leaflet.svg" width={18} height={18} className="shrink-0" />
	),
	"Turf.js": (
		<img
			src="/turfjs.png"
			width={18}
			height={18}
			className="shrink-0 rounded-[3px]"
		/>
	),
	PostgreSQL: <PostgreSQL size={18} />,
	MongoDB: <MongoDB size={18} />,
	MySQL: <img src="/mysql.svg" width={18} height={18} className="shrink-0" />,
	Redis: <Redis size={18} />,
	PostGIS: (
		<img src="/postgis.svg" width={18} height={18} className="shrink-0" />
	),
	AWS: <AWS size={18} />,
	Cloudflare: <Cloudflare size={18} />,
	Electron: <Electron size={18} />,
	"Capacitor.js": (
		<img
			src="/capacitorjs.png"
			width={18}
			height={18}
			className="shrink-0 rounded-[3px]"
		/>
	),
};
