import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "パワープラント" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "やけつくけむり" },
			cost: ["Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784330,
				tcgplayer: 612987,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784330,
				tcgplayer: 612987,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [324],
}

export default card
