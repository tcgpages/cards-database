import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "こうてつのように かたい カラで やわらかい なかみを まもっている。 しんかするまで じっと たえている。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },
	level: 9,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "うか" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、自分の山札から、このポケモンから進化する「進化カード」を1枚選び、このポケモンの上にのせ、進化させる。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ぶつかる" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698592,
				tcgplayer: 606858,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698592,
				tcgplayer: 606858,
			},
		},
	],
	rarity: "Common",
	dexId: [11],
}

export default card
