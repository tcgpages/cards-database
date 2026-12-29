import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ニドリーノ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "すぐに 怒って 戦おうとする。 しかも 頭の ツノは 刺さると 強烈な 毒素を 出す 仕組み。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニドラン♂" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "ニドプレス" },
			damage: "40+",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "自分のベンチに「ニドリーナ」がいるなら、40ダメージを追加。" },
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
				cardmarket: 562580,
				tcgplayer: 603301,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562580 },
		},
	],
	rarity: "Common",
	dexId: [33],
}

export default card
