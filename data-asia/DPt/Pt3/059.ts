import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "キノガッサ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "キノココ" },
	level: 37,

	attacks: [
		{
			name: { ja: "フロートアッパー" },
			damage: 40,
			cost: ["Fighting"],
			effect: { ja: "次の自分の番の終わりまで、このワザを受けた相手のにげるエネルギーは、すべてなくなる。" },
		},
		{
			name: { ja: "クラッシュボンバー" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手に特殊エネルギーがついているなら、40ダメージを追加。その後、相手の特殊エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677610,
				tcgplayer: 607443,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677610 },
		},
	],
	rarity: "Uncommon",
	dexId: [286],
}

export default card
