import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "アーボ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "顎を 外すことで 自分より 大きな 獲物も 丸呑みに する。 食後は 身体を 丸め 休む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まきつく" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564717,
				tcgplayer: 596503,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [23],
}

export default card
