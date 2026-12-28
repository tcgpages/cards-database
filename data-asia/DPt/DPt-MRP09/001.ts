import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "チコリータM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 34,

	attacks: [
		{
			name: { ja: "きりきざむ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613750 },
		},
	],
	rarity: "None",
	dexId: [152],
	suffix: "SP",
}

export default card
