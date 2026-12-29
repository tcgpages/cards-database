import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "タッツー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "サンゴの かげに すみかを つくる。 きけんを かんじると くちから まっくろい スミを はいて にげる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "えんまく" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手は、ワザを使うときコインを1回投げ、ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ぎゃくふんしゃ" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698333,
				tcgplayer: 606973,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698333,
				tcgplayer: 606973,
			},
		},
	],
	rarity: "Common",
	dexId: [116],
}

export default card
