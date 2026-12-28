import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ベロベルト" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "のどの おくに だえきを ためる ばしょが あって べろを まきとって そのなかに しまう ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベロリンガ" },

	attacks: [
		{
			name: { ja: "ベロベロシュート" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン1匹に、このポケモンについているエネルギーの数×10ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "からめてすいとる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668847,
				tcgplayer: 608438,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668847 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668847 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668847 },
		},
	],
	rarity: "Uncommon",
	dexId: [463],
}

export default card
