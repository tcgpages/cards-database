import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },

	attacks: [
		{
			name: { ja: "おさそいサーチ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札のポケモンを2枚まで、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "たたきつける" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668964,
				tcgplayer: 608649,
			},
		},
	],
	rarity: "Common",
	dexId: [148],
}

export default card
