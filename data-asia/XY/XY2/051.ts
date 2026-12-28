import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "フラベベ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 40,
	types: ["Fairy"],

	description: { ja: "花の 秘めた 力を 引き出して 自在に 操る。 フラベベが 持つ 花は もはや 体の 一部だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アロマセラピー" },
			cost: ["Fairy"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564354,
				tcgplayer: 603349,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564354 },
		},
	],
	rarity: "Common",
	dexId: [669],
}

export default card
