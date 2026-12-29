import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	level: 46,

	attacks: [
		{
			name: { ja: "きょうかボルト" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "自分に「ポケモンのどうぐ」がついているなら、相手のベンチの「進化していないポケモン」全員にも、それぞれ20ダメージ。" },
		},
		{
			name: { ja: "サンダーブラスト" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の雷エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676165,
				tcgplayer: 607711,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676165 },
		},
	],
	rarity: "Rare",
	dexId: [26],
}

export default card
