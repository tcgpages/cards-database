import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヌメルゴン" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "伸び縮みする ツノで 攻撃。 プロボクサー １００人分の パンチに 匹敵する 威力。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヌメイル" },

	attacks: [
		{
			name: { ja: "リキッドブロー" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンのにげるために必要なエネルギーの数×20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "かがやくいぶき" },
			damage: 110,
			cost: ["Water", "Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンは特殊状態にならない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563572,
				tcgplayer: 603929,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563572 },
		},
	],
	rarity: "Rare",
	dexId: [706],
}

export default card
