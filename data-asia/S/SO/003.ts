import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "Sekio",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "６本の しっぽは 育つごとに 毛並みが 良くなり 美しくなる。 抱きしめると ほんのり 温かい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひだね" },
			damage: 30,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 681830,
				tcgplayer: 594008,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [37],
}

export default card
