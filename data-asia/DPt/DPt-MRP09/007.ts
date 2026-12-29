import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマM" },
	illustrator: "2009 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",
	level: 39,

	attacks: [
		{
			name: { ja: "バブルこうせん" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 613760 },
		},
	],
	rarity: "None",
	dexId: [393],
	suffix: "SP",
}

export default card
