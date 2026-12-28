import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "こがす" },
			cost: ["Fire"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「やけど」状態にする。" },
		},
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613958,
				cardmarket: 571141,
			},
		},
	],
	rarity: "Promo",
	dexId: [5],
}

export default card
