import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "SATOSHI NAKAI",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],

	description: { ja: "モンスターボールが 売り出されたのと 同じ 時期に 発見された。 なにか 関係があると いわれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ピッカリだま" },
			damage: 20,
			cost: ["Lightning"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564714,
				tcgplayer: 596500,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [100],
}

export default card
