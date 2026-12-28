import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "マフォクシーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ワンダーフレア" },
			damage: "80+",
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見て、その中のエネルギーの枚数×40ダメージを追加。" },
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
				tcgplayer: 601953,
				cardmarket: 552939,
			},
		},
	],
	rarity: "Promo",
	dexId: [655],
}

export default card
