import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "ハスボー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "エナジーボール" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "ワザエネルギーよりも多くエネルギーがついているなら、多いエネルギー×10ダメージを追加。追加できるのはエネルギー2個ぶんまで。" },
		},
		{
			name: { ja: "こうごうせい" },
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の草エネルギーを1枚、自分のポケモンにつける。その後、山札を切る。" },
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
				cardmarket: 678587,
				tcgplayer: 607030,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678587,
				tcgplayer: 607030,
			},
		},
	],
	rarity: "Common",
	dexId: [270],
}

export default card
