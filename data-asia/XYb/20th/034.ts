import { Card } from "../../../interfaces"
import Set from "../20th"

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
			thirdParty: {
				cardmarket: 563065,
				tcgplayer: 605217,
			},
		},
	],
	rarity: "None",
	dexId: [75],
}

export default card
