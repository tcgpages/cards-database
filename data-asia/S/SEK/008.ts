import { Card } from "../../../interfaces"
import Set from "../SEK"

const card: Card = {
	set: Set,
	name: { ja: "カムカメ" },
	illustrator: "sowsow",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "頭の ツノは 岩の 硬さ。 ツノで 戦い ひるんだ 隙に パクリと 噛みつき 離さない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 523755,
				tcgplayer: 594266,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [833],
}

export default card
