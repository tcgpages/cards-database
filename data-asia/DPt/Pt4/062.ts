import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ドーミラー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 50,
	types: ["Metal"],
	stage: "Basic",
	level: 9,

	attacks: [
		{
			name: { ja: "スピードひこう" },
			damage: 10,
			cost: ["Metal"],
		},
		{
			name: { ja: "じんつうりき" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676212,
				tcgplayer: 607659,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676212 },
		},
	],
	rarity: "Common",
	dexId: [436],
}

export default card
