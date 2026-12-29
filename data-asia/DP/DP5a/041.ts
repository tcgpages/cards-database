import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "エムリット" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Basic",
	level: 55,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サイコバインド" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。次の相手の番、相手プレイヤーは、ポケパワーを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "じんつうりき" },
			damage: "20+",
			cost: ["Psychic", "Psychic"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698490,
				tcgplayer: 606912,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698490,
				tcgplayer: 606912,
			},
		},
	],
	rarity: "Rare",
	dexId: [481],
}

export default card
