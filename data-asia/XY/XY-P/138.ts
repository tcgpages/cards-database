import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガバシャーモEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fire"],
	stage: "MEGA",
	evolveFrom: { ja: "バシャーモEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ムーンサルトブレイズ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ムーンサルトブレイズ」のダメージは「+100」される。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602043,
				cardmarket: 553409,
			},
		},
	],
	rarity: "Promo",
	dexId: [257],
}

export default card
