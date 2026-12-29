import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "10まんボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
		{
			name: { ja: "スパークボールGX" },
			damage: 200,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564713,
				tcgplayer: 596482,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [26],
}

export default card
