import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },
	level: 38,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ネオテニー" },
			effect: {
				ja: "自分の番に1回使える。このポケモンから「ブースター」のカードをはがし、退化させる。はがしたカードは、自分の手札にもどす。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "エボルブフレア" },
			damage: "40+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "この番に、自分が「イーブイ」から進化していたなら、20ダメージを追加し、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678091 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 678091 },
		},
	],
	rarity: "Rare",
	dexId: [136],
}

export default card
