import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "ドラゴンシフト" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "さいみんはどう" },
			damage: 30,
			cost: ["Lightning", "Water", "Colorless"],
			effect: { ja: "相手を「ねむり」状態にする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613964,
				cardmarket: 571147,
			},
		},
	],
	rarity: "Promo",
	dexId: [148],
}

export default card
