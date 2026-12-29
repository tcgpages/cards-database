import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "チルタリス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "チルット" },

	attacks: [
		{
			name: { ja: "りゅうのまい" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "りゅうのうた" },
			damage: 30,
			cost: ["Water", "Lightning"],
			effect: { ja: "相手のバトルポケモン全員を、それぞれねむりにする。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }, { type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784363,
				tcgplayer: 612980,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784363,
				tcgplayer: 612980,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [334],
}

export default card
