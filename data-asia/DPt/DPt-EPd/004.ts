import { Card } from "../../../interfaces"
import Set from "../DPt-EPd"

const card: Card = {
	set: Set,
	name: { ja: "ゴウカザル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "てあしに ほのおを まとった どくとくの かくとうわざを つかい どんな あいてにも たちむかう。" },
	stage: "Stage2",
	evolveFrom: { ja: "モウカザル" },
	level: 44,

	attacks: [
		{
			name: { ja: "ファイヤーラッシュ" },
			damage: "80×",
			cost: ["Fire"],
			effect: { ja: "自分の場の炎エネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数ぶんコインを投げ、オモテ×80ダメージ。" },
		},
		{
			name: { ja: "いかり" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 678488 },
		},
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678488,
				tcgplayer: 609032,
			},
		},
	],
	rarity: "None",
	dexId: [392],
}

export default card
