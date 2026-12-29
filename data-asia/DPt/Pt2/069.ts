import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ゴンベ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 13,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「カビゴン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねむる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の特殊状態をすべて回復し、自分のダメージカウンターを6個とる。その後、自分をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678149,
				tcgplayer: 607152,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678149,
				tcgplayer: 607152,
			},
		},
	],
	rarity: "Common",
	dexId: [446],
}

export default card
