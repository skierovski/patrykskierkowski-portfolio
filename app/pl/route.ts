import { portfolio } from "../../lib/portfolio"
export const dynamic = "force-static"
export function GET() { return portfolio(true) }
