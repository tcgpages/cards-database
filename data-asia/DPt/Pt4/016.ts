import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },
	level: 31,

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "ほのおパンチ" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676149,
				tcgplayer: 607666,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676149 },
		},
	],
	rarity: "Uncommon",
	dexId: [5],
}

export default card
