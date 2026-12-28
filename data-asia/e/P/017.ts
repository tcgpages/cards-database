import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Hiroaki Ito",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げ、「おもて」なら、20ダメージを追加する。" },
		},
		{
			name: { ja: "バーストウインド" },
			damage: 40,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613737,
				cardmarket: 571203,
			},
		},
	],
	rarity: "Promo",
	dexId: [157],
}

export default card
