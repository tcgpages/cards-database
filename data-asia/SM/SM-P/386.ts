import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "謎の エネルギーに よって 活動。 古代から 動き続けているので そろそろ パワーが 尽きるとも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おんがえし" },
			damage: 10,
			cost: ["Psychic"],
			effect: { ja: "のぞむなら、自分の手札が5枚になるように、山札を引く。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598463,
				cardmarket: 471564,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [622],
}

export default card
