import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "体が プログラムで できている。 電子空間を 自由自在に 移動できる 能力を持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "データチェック" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を見る。そして山札を切る。" },
		},
		{
			name: { ja: "かくばる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563576,
				tcgplayer: 603957,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563576 },
		},
	],
	rarity: "Common",
	dexId: [137],
}

export default card
