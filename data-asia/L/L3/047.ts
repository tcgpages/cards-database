import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ガラガラ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "もっている ホネで いしをたたいて おとをだし なかまに れんらくする ようすが もくげき された。" },
	stage: "Stage1",
	evolveFrom: { ja: "カラカラ" },

	attacks: [
		{
			name: { ja: "ホネブーメラン" },
			damage: "60×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×60ダメージ。" },
		},
		{
			name: { ja: "ホネインパクト" },
			damage: "20+",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "場に「スタジアム」があるなら、60ダメージを追加。その後、場の「スタジアム」をトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668832,
				tcgplayer: 608423,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668832 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668832 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668832 },
		},
	],
	rarity: "Uncommon",
	dexId: [105],
}

export default card
