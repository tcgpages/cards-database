import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ハネッコ" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "かぜに ながされて ただよう。 のやまに ハネッコが あつまりだすと はるが おとずれると いわれている。" },
	stage: "Basic",
	level: 7,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "わたくさ" },
			effect: { ja: "このポケモンに草エネルギーがついているなら、このポケモンのにげるエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ホッピングヒール" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "自分の特殊状態をすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698775,
				tcgplayer: 605924,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698775,
				tcgplayer: 605924,
			},
		},
	],
	rarity: "Common",
	dexId: [187],
}

export default card
