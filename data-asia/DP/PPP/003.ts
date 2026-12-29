import { Card } from "../../../interfaces"
import Set from "../PPP"

const card: Card = {
	set: Set,
	name: { ja: "ポッチャマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],
	stage: "Basic",
	level: "8",

	attacks: [
		{
			name: { ja: "みずとばし" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン1匹に、弱点・抵抗力に関係なく、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613884,
				cardmarket: 566514,
			},
		},
	],
	rarity: "Promo",
	dexId: [393],
}

export default card
