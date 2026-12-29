import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヌマクロー" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ミズゴロウ" },
	level: 21,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "とびこむ" },
			effect: {
				ja: "このポケモンがベンチにいるなら、自分の番に1回使える。コインを1回投げオモテなら、自分のバトルポケモンについているエネルギーをすべて、このポケモンにつけ替える。つけ替えた場合、このポケモンを自分のバトルポケモンと入れ替える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "マッドショット" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677567,
				tcgplayer: 607454,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677567 },
		},
	],
	rarity: "Uncommon",
	dexId: [259],
}

export default card
