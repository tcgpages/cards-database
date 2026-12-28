import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "ツノが へんけいして できた おおあごが あたまに ついている。 てっこつを かみきってしまう。" },
	stage: "Basic",
	level: 32,

	attacks: [
		{
			name: { ja: "えらびだす" },
			cost: [],
			effect: {
				ja: "自分または相手の、ウラになっているサイドを1枚、オモテにする。そのカードが「サポーター」なら、そのカードの効果を、このワザの効果として使う。（オモテにしたサイドは、そのカードをとるまでオモテのまま。）",
			},
		},
		{
			name: { ja: "アゴでかみつく" },
			damage: 20,
			cost: ["Metal", "Colorless"],
			effect: { ja: "次の自分の番、このワザを受けた相手が受けるワザのダメージは、「+20」される。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698651,
				tcgplayer: 606857,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698651,
				tcgplayer: 606857,
			},
		},
	],
	rarity: "Rare",
	dexId: [303],
}

export default card
