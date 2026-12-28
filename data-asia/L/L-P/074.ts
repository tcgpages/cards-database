import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Ayaka Yoshida",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "じかんの ながれを じざいに あやつることで かこや みらいへ いどうすることが できるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "タイムリワインド" },
			damage: 70,
			cost: ["Metal", "Metal", "Metal", "Metal"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608613,
				cardmarket: 566214,
			},
		},
	],
	rarity: "Promo",
	dexId: [483],
}

export default card
