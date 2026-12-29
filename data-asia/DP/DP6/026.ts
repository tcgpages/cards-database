import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ライチュウ" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "れんさかみなり" },
			effect: {
				ja: "このポケモンが、レベルアップした番に「ボルテージシュート」を使ったなら、そのあとに追加で1回、このポケモンはワザを使える（追加できるのは1回だけ）。このポケモンが特殊状態なら、このボディーははたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ボルテージシュート" },
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分の手札の雷エネルギーを2枚トラッシュし、相手のポケモン1匹に、80ダメージ。（トラッシュできないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 690585 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690585 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [26],
}

export default card
