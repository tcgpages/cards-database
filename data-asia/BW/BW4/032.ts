import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "シビルドン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "吸盤の 口で 獲物に 吸いつき 食い込ませた キバから 電気を 流して 感電させる。" },
	stage: "Stage2",
	evolveFrom: { ja: "シビビール" },

	attacks: [
		{
			name: { ja: "バキュームヒール" },
			damage: 40,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "すすっていたぶる" },
			cost: ["Lightning", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569265,
				tcgplayer: 601376,
			},
		},
	],
	rarity: "Rare",
	dexId: [604],
}

export default card
