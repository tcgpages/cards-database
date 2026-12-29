import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "フシギソウ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "フシギダネ" },

	attacks: [
		{
			name: { ja: "どくのしる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「どく」状態にする。" },
		},
		{
			name: { ja: "ふみつけ、" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、20ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613957,
				cardmarket: 571140,
			},
		},
	],
	rarity: "Promo",
	dexId: [2],
}

export default card
