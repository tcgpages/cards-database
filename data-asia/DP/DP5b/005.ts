import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "テッカニン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "あまりに こうそくで うごくため すがたが みえなくなる ことがある。 じゅえきに あつまってくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツチニン" },
	level: 42,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "からぬけ" },
			effect: {
				ja: "自分の番に、このカードを手札から出してポケモンを進化させたとき、1回使える。自分の手札またはトラッシュから、「ヌケニン」を1枚選び、「たねポケモン」としてベンチに出す。自分のベンチに空きがないなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "そぎおとす" },
			damage: 30,
			cost: ["Grass"],
			effect: { ja: "相手の手札が6枚以上なら、その手札が5枚になるまで、オモテを見ないでカードを選び、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698325,
				tcgplayer: 606987,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698325,
				tcgplayer: 606987,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [291],
}

export default card
