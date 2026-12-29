import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "イワパレス" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "重たい 岩を 背負って 乾燥した 土地を 何日でも 移動できる 脚力を 持つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "イシズマイ" },

	attacks: [
		{
			name: { ja: "いあいぎり" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
		{
			name: { ja: "ヘビーバレット" },
			damage: 70,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604705,
				cardmarket: 569366,
			},
		},
	],
	rarity: "None",
	dexId: [558],
}

export default card
