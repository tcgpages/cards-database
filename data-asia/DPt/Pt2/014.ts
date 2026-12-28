import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 48,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ネオテニー" },
			effect: {
				ja: "自分の番に1回使える。このポケモンから「シャワーズ」のカードをはがし、退化させる。はがしたカードは、自分の手札にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "だくりゅう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "エボルブアクア" },
			cost: ["Water", "Colorless"],
			effect: { ja: "ダメージカウンターがのっている相手のポケモン1匹に、40ダメージ。この番に、自分が「イーブイ」から進化していたなら、このワザのダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678094 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678094 },
		},
	],
	rarity: "Rare",
	dexId: [134],
}

export default card
