import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウex" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 220,
	types: ["Fire"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ふしちょうのいぶき" },
			cost: ["Fire"],
		},
		{
			name: { ja: "エターナルブレイズ" },
			damage: 180,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744598,
				tcgplayer: 591915,
			},
		},
	],
	rarity: "None",
	dexId: [250],
}

export default card
