import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "カイリキー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴーリキー" },
	level: 62,

	attacks: [
		{
			name: { ja: "おとす" },
			damage: 40,
			cost: ["Fighting"],
			effect: { ja: "相手が進化していないなら、このワザのダメージを与える代わりに、相手をきぜつさせる。" },
		},
		{
			name: { ja: "ハリケーンパンチ" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "いかり" },
			damage: "60+",
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分のダメージカウンター×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690610,
				tcgplayer: 608173,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690610,
				tcgplayer: 608173,
			},
		},
	],
	rarity: "Rare",
	dexId: [68],
}

export default card
