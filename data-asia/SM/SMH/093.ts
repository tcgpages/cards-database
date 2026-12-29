import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "アブリー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 30,
	types: ["Fairy"],

	description: { ja: "花のミツや 花粉が 餌。 オーラを 感じる 力を 持ち 咲きそうな 花を 見分けている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564971,
				tcgplayer: 599309,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [742],
}

export default card
