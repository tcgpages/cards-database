import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "ジャイロスワップ" },
			cost: ["Psychic"],
			effect: { ja: "自分のにげるエネルギーと同じ数ぶんのダメージカウンターを、相手にのせる。" },
		},
		{
			name: { ja: "ねんりき" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [{ type: "Fire", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690605,
				tcgplayer: 608115,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690605,
				tcgplayer: 608115,
			},
		},
	],
	rarity: "Common",
	dexId: [436],
}

export default card
