import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ブーピッグ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "黒真珠で サイコパワーを 強め 奇妙な ステップで 相手の 心を 操るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "バネブー" },

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "じんつうりき" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、60ダメージを追加。" },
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
				cardmarket: 568608,
				tcgplayer: 601597,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568608,
				tcgplayer: 601597,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [326],
}

export default card
