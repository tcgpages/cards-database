import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Yuri Umemura",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "あたらしい かざんが できるたび うまれてくると つたえられる だいちを かけめぐる ポケモン。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "しんそく" },
			effect: { ja: "このポケモンの「にげるエネルギー」は、このポケモンについている炎エネルギーの数ぶん、少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "やまかじ" },
			damage: 70,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "自分の山札を上から3枚トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608601,
				cardmarket: 566202,
			},
		},
	],
	rarity: "Promo",
	dexId: [244],
}

export default card
