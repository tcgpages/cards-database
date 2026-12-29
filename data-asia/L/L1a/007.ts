import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ポポッコ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "あたまのうえに さいた ハナは きおんに よって ひらいたり とじたりする せいしつを もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ハネッコ" },

	attacks: [
		{
			name: { ja: "はねとばす" },
			damage: "20+",
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669921,
				tcgplayer: 608009,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669921 },
		},
	],
	rarity: "Common",
	dexId: [188],
}

export default card
