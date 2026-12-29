import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "パルキア" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "くうかんの つながりを じざいに あやつることで とおくの ばしょや いくうかんに いどうできるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワームホール" },
			damage: 60,
			cost: ["Water", "Water", "Water", "Water"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。その後、相手は相手のバトルポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608612,
				cardmarket: 566213,
			},
		},
	],
	rarity: "Promo",
	dexId: [484],
}

export default card
