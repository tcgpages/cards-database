import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "セレビィ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "じかんを こえる ちからを つかう。 へいわな じだいにだけ すがたを みせると いわれている。" },
	stage: "Basic",
	level: 39,

	attacks: [
		{
			name: { ja: "めばえ" },
			cost: [],
			effect: { ja: "自分の山札の草エネルギーを1枚、自分につける。その後、山札を切る。" },
		},
		{
			name: { ja: "リーフトルネード" },
			damage: 30,
			cost: ["Grass", "Grass"],
			effect: { ja: "のぞむなら、自分の場の草の基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699004,
				tcgplayer: 605818,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699004,
				tcgplayer: 605818,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [251],
}

export default card
