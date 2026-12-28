import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "リザードンGX" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 250,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	suffix: "GX",

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 140,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
		{
			name: { ja: "フレアドライブGX" },
			damage: 300,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564703,
				tcgplayer: 596480,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [6],
}

export default card
