import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "Wataru Kawahara",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つるぎのまい" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ロストクロー」のダメージは「60」になる。" },
		},
		{
			name: { ja: "ロストクロー" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び、ロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608595,
				cardmarket: 566196,
			},
		},
	],
	rarity: "Promo",
	dexId: [335],
}

export default card
