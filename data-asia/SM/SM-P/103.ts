import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "手強い 相手を 前に するほど 血が 高ぶる。 勝つためなら 我が身を かえりみず 襲いかかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ツメできりさく" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598180,
				cardmarket: 468899,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [745],
}

export default card
