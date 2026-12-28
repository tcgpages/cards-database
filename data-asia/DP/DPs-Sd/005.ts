import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },
	level: 45,

	attacks: [
		{
			name: { ja: "フラッシュ" },
			damage: 20,
			cost: ["Lightning"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "でんきぶんかい" },
			damage: "40+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の雷エネルギー×10ダメージを追加。コインを1回投げウラなら、自分の雷エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690536 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690536,
				tcgplayer: 609073,
			},
		},
	],
	rarity: "None",
	dexId: [101],
}

export default card
