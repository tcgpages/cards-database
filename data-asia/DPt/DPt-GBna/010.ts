import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "ビーダルが ダムを つくった かわは はんらん することがないので ちかくの ひとから かんしゃされる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },
	level: 20,

	attacks: [
		{
			name: { ja: "ころがりタックル" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "しっぽビンタ" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678453,
				tcgplayer: 608992,
			},
		},
	],
	rarity: "None",
	dexId: [400],
}

export default card
