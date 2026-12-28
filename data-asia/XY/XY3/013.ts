import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ワカシャモ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "１秒間に キックを １０発 繰り出す 足技の 持ち主。 鋭い 鳴き声で 威嚇する。" },
	stage: "Stage1",
	evolveFrom: { ja: "アチャモ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "くうちゅうさっぽう" },
			damage: "50+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564068,
				tcgplayer: 603452,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564068 },
		},
	],
	rarity: "Common",
	dexId: [256],
}

export default card
