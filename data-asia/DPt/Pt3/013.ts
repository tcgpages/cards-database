import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "キノココ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "しびれごな" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677537,
				tcgplayer: 607393,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677537 },
		},
	],
	rarity: "Common",
	dexId: [285],
}

export default card
