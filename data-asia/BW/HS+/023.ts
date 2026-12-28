import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "砂漠の 砂の 中で 生活。 太陽に 温められた 砂が 体温の 低下を 防ぐのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569882 },
		},
	],
	rarity: "None",
	dexId: [551],
}

export default card
