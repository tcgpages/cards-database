import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "デンリュウex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "モココ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ギガボルト" },
			damage: "40+",
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784345,
				tcgplayer: 613001,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784345,
				tcgplayer: 613001,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [181],
}

export default card
