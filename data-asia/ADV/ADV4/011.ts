import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のサボネア" },
	illustrator: "K. Utsunomiya",
	category: "Pokemon",
	hp: 50,
	types: ["Grass", "Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にらむ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784213,
				tcgplayer: 612895,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784213,
				tcgplayer: 612895,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [331],
}

export default card
