import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "match",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "バクオングの とおぼえは １０キロ 先まで 届く。 体中の 穴から 様々な 音を 出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },

	attacks: [
		{
			name: { ja: "はかいおん" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中の「グッズ」をすべてトラッシュする。" },
		},
		{
			name: { ja: "りんしょう" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "ワザ「りんしょう」を持つ自分のポケモンの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568493,
				tcgplayer: 601665,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568493,
				tcgplayer: 601665,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [295],
}

export default card
