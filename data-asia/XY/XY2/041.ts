import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ゴローン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 100,
	types: ["Fighting"],

	description: { ja: "山から 転がり 落ちるとき 体の あちこちが 取れても 気にしない 豪快な 性格。" },
	stage: "Stage1",
	evolveFrom: { ja: "イシツブテ" },

	attacks: [
		{
			name: { ja: "すてみタックル" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564344,
				tcgplayer: 603359,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564344,
				tcgplayer: 603359,
			},
		},
	],
	rarity: "Common",
	dexId: [75],
}

export default card
