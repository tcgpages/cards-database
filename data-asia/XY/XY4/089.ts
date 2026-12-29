import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ライボルトEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "アサルトレーザー" },
			damage: "60+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のバトルポケモンに「ポケモンのどうぐ」がついているなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564047,
				tcgplayer: 603607,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564047,
				tcgplayer: 603607,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [310],
}

export default card
