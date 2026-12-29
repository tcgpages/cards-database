import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "警戒心が とても 強い。 危険を 感じると 軽やかに 飛び跳ねて 走り去ってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },

	attacks: [
		{
			name: { ja: "いやしのうた" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のポケモン全員のHPを、それぞれ「60」回復する。" },
		},
		{
			name: { ja: "けりとばす" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568738,
				tcgplayer: 601559,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568738,
				tcgplayer: 601559,
			},
		},
	],
	rarity: "Common",
	dexId: [428],
}

export default card
