import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },

	attacks: [
		{
			name: { ja: "ゆびをふる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ちいさくなる" },
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744605,
				tcgplayer: 591922,
			},
		},
	],
	rarity: "None",
	dexId: [36],
}

export default card
