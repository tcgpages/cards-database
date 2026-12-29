import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "バクオングの 遠ぼえは １０キロ 先まで 届く。 体中の 穴から さまざまな 音を 出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },

	attacks: [
		{
			name: { ja: "ばくおんぱ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564031,
				tcgplayer: 603560,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564031 },
		},
	],
	rarity: "Uncommon",
	dexId: [295],
}

export default card
