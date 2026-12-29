import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "アクア団のライボルト" },
	illustrator: "K. Utsunomiya",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "アクア団のラクライ" },

	attacks: [
		{
			name: { ja: "サンダースパーク" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784241,
				tcgplayer: 612841,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784241,
				tcgplayer: 612841,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [310],
}

export default card
