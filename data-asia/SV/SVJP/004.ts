import { Card } from "../../../interfaces"
import Set from "../SVJP"

const card: Card = {
	set: Set,
	name: { ja: "セビエ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "背びれで 熱を 吸収して 氷エネルギーに 変換する。 高温ほど エネルギーが 溜まる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 770906,
				tcgplayer: 588622,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [996],
}

export default card
