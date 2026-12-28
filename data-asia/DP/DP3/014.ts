import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "キノガッサ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "みじかい うでは パンチを だすとき ぐーんと のびる。プロボクサー かおまけの テクニックを もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "キノココ" },
	level: 40,

	attacks: [
		{
			name: { ja: "ドレインパンチ" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "相手のエネルギーの数ぶんのダメージカウンターを、自分からとる。" },
		},
		{
			name: { ja: "ホーミングアッパー" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のにげるエネルギーがないなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698782,
				tcgplayer: 605890,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698782,
				tcgplayer: 605890,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [286],
}

export default card
