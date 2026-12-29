import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ヒードランM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",
	level: 57,

	attacks: [
		{
			name: { ja: "ほのおのうず" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、自分のエネルギーを2個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613755 },
		},
	],
	rarity: "None",
	dexId: [485],
	suffix: "SP",
}

export default card
