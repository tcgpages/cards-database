import { Card } from "../../../interfaces"
import Set from "../CLF"

const card: Card = {
	set: Set,
	name: { ja: "パラセクト" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "パラス" },

	attacks: [
		{
			name: { ja: "えいようほきゅう" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "じゅくすいほうし" },
			damage: 40,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 743169,
				tcgplayer: 591947,
			},
		},
	],
	rarity: "None",
	dexId: [47],
}

export default card
