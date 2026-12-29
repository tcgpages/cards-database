import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ゴース" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 14,

	attacks: [
		{
			name: { ja: "まっくらやみ" },
			cost: [],
			effect: { ja: "次の相手の番、相手プレイヤーは、手札から「トレーナー」を出して使えない。" },
		},
		{
			name: { ja: "トリックガス" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690589,
				tcgplayer: 608154,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690589,
				tcgplayer: 608154,
			},
		},
	],
	rarity: "Common",
	dexId: [92],
}

export default card
