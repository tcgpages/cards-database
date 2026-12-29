import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "かみなりが おちたときのような なきごえで ほえながら だいちを かけめぐる ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんそく" },
			effect: { ja: "このポケモンの「にげるエネルギー」は、このポケモンについている雷エネルギーの数ぶん、少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "らくらい" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のポケモン1匹にも、20ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608603,
				cardmarket: 566204,
			},
		},
	],
	rarity: "Promo",
	dexId: [243],
}

export default card
