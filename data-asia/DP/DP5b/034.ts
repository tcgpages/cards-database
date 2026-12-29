import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "アグノムLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "アグノム" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "サイキックオーラ" },
			effect: { ja: "自分の場の超ポケモン全員の弱点は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ディープバランス" },
			cost: ["Psychic"],
			effect: { ja: "相手の場にあるエネルギーの数ぶんのダメージカウンターを、相手のポケモン1匹にのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698391,
				tcgplayer: 606951,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698391 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [482],
}

export default card
