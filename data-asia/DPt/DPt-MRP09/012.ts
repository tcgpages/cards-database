import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],
	stage: "Basic",
	level: 45,

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613759 },
		},
	],
	rarity: "None",
	dexId: [25],
	suffix: "SP",
}

export default card
