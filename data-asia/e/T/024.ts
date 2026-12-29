import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "イマクニ?のバクオングex" },
	illustrator: "Imakuni?",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "イマクニ?のドゴーム" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "「    」（←好きな人の名前を書く）" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613969,
				cardmarket: 571154,
			},
		},
	],
	rarity: "Promo",
	dexId: [295],
}

export default card
