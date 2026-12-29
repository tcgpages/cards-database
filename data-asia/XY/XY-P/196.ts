import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ニャオニクスEX" },
	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "シャドーイヤー" },
			effect: { ja: "自分の場のポケモンにのっているダメカンを1個選び、相手の場のポケモンにのせ替える。この特性は、このポケモンがバトル場にいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "マインドショック" },
			damage: 60,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602100,
				cardmarket: 553688,
			},
		},
	],
	rarity: "Promo",
	dexId: [678],
}

export default card
