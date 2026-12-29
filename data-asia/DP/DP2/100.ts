import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ガブリアス" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "からだを おりたたみ つばさを のばすと まるで ジェットき。 おんそくで とぶことが できる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ガバイト" },
	level: 66,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "レインボースケイル" },
			effect: {
				ja: "このポケモンが、このポケモンのエネルギーと同じタイプの弱点を持つバトルポケモンに、ワザによるダメージを与えるとき、そのダメージは、すべて「+40」される。このボディーは、このポケモンに特殊エネルギーがついているならはたらかない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "りゅうのキバ" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Colorless", value: "+30" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699094 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699094,
				tcgplayer: 605802,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [445],
}

export default card
