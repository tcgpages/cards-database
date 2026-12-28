import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ヒノアラシM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",
	level: 37,

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "20+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613752 },
		},
	],
	rarity: "None",
	dexId: [155],
	suffix: "SP",
}

export default card
