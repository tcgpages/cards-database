import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "パルキアM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Basic",
	level: 70,

	attacks: [
		{
			name: { ja: "いっとうりょうだん" },
			damage: 50,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン1匹にも、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613758 },
		},
	],
	rarity: "None",
	dexId: [484],
	suffix: "SP",
}

export default card
