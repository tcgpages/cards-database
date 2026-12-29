import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "キャタピー" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "あかい しょっかくから においを だして てきを おいはらう。 だっぴを くりかえし おおきくなる。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ようか" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。コインを1回投げオモテなら、自分の山札から、このポケモンから進化する「進化カード」を1枚選び、このポケモンの上にのせ、進化させる。その後、山札を切る。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698591,
				tcgplayer: 606823,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698591,
				tcgplayer: 606823,
			},
		},
	],
	rarity: "Common",
	dexId: [10],
}

export default card
