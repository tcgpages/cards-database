import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "チェリンボ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: [],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "タネマシンガン" },
			damage: "10×",
			cost: ["Grass"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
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
				cardmarket: 690567,
				tcgplayer: 608124,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690567,
				tcgplayer: 608124,
			},
		},
	],
	rarity: "Common",
	dexId: [420],
}

export default card
