import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../PCG7"

const card: Card = {
	set: Set,
	name: {
		ja: "ニャースδ-デルタ種",
	},

	rarity: "Common",
	category: "Pokemon",
	dexId: [52],
	hp: 50,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			cost: ["Darkness"],
			name: {
				ja: "スラッシュ",
			},
			damage: 10,
		},
		{
			cost: ["Metal", "Colorless"],
			name: {
				ja: "給料日",
			},
			effect: {
				ja: "カードを描きます。",
			},
			damage: 10,
		},
	],

	retreat: 1,

	variants: [
		{
			type: "normal",
			subtype: "unlimited",
		},
		{
			type: "normal",
			stamp: ["1st edition"],
		},
	],
};

export default card
