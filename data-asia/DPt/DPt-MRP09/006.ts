import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ワニノコM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 36,

	attacks: [
		{
			name: { ja: "みずとばし" },
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613765 },
		},
	],
	rarity: "None",
	dexId: [158],
	suffix: "SP",
}

export default card
