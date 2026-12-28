import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "ププリン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "やわらかく だんりょくせいのある からだは いちど はずむと ぜんぜん とまれなくなってしまう。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「プリン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "たずねる" },
			cost: [],
			effect: { ja: "自分の山札からカードを1枚引く。この番に、自分が手札から「サポーター」を出して使っていないなら、さらに2枚引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698636,
				tcgplayer: 606840,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698636,
				tcgplayer: 606840,
			},
		},
	],
	rarity: "Common",
	dexId: [174],
}

export default card
