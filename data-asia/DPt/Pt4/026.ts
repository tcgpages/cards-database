import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ユキワラシ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "こおりのいき" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "にどずつき" },
			damage: "20×",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676159,
				tcgplayer: 607721,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676159 },
		},
	],
	rarity: "Common",
	dexId: [361],
}

export default card
