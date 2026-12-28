import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤッキー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "尻尾から 高圧の 水を 発射すると コンクリートの 壁も 破壊する 威力。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒヤップ" },

	attacks: [
		{
			name: { ja: "リサイクル" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから好きなカードを1枚選び、相手に見せてから、山札の上にもどす。" },
		},
		{
			name: { ja: "なみのり" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564447,
				tcgplayer: 603190,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564447,
				tcgplayer: 603190,
			},
		},
	],
	rarity: "Common",
	dexId: [516],
}

export default card
