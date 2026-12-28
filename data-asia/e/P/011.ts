import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ギャロップ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ポニータ" },

	attacks: [
		{
			name: { ja: "とびこえる" },
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ほのおでこがす" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「やけど」状態にする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613727,
				cardmarket: 571192,
			},
		},
	],
	rarity: "Promo",
	dexId: [78],
}

export default card
