import { Card } from "../../../interfaces"
import Set from "../T"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エナジーシェア" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほのおでこがす" },
			damage: 40,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、相手を「やけど」状態にする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613960,
				cardmarket: 571143,
			},
		},
	],
	rarity: "Promo",
	dexId: [146],
}

export default card
