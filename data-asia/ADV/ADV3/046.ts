import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ボーマンダ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "コモルー" },

	attacks: [
		{
			name: { ja: "こうそくいどう" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 60,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Fire", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784366,
				tcgplayer: 612979,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784366,
				tcgplayer: 612979,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [373],
}

export default card
