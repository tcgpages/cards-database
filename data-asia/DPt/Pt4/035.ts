import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Mana Ibe",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },
	level: 46,

	attacks: [
		{
			name: { ja: "きずにかみつく" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手のダメージカウンター×10ダメージを追加。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676168,
				tcgplayer: 607696,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 676168,
				tcgplayer: 607696,
			},
		},
	],
	rarity: "Rare",
	dexId: [310],
}

export default card
