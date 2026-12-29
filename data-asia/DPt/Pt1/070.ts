import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "ヒーリングトライアル" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のダメージカウンターを3個とる。ウラなら、相手のダメージカウンターを3個とる。" },
		},
		{
			name: { ja: "やさしいパンチ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手にダメージカウンターがのっているなら、このワザのダメージは「10」になる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678670,
				tcgplayer: 607021,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678670,
				tcgplayer: 607021,
			},
		},
	],
	rarity: "Common",
	dexId: [113],
}

export default card
