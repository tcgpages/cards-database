import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴーリキー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "疲れることのない 強靱な 肉体を 持つ。 重い 荷物の 運搬などの 仕事を 手伝う。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワンリキー" },
	level: 40,

	attacks: [
		{
			name: { ja: "からてチョップ" },
			damage: "60-",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージぶん、このワザのダメージは小さくなる。" },
		},
		{
			name: { ja: "じごくぐるま" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562512,
				tcgplayer: 606118,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [67],
}

export default card
