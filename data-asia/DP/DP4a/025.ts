import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "マニューラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ニューラ" },
	level: 30,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "あくにそめる" },
			effect: {
				ja: "自分の番に1回使える。このパワーを使うときに、自分のバトル場にいたポケモン全員は、この番の終わりまで、悪タイプになる。（そのポケモンがバトル場をはなれたなら、この効果はなくなる。）",
			},
		},
	],

	attacks: [
		{
			name: { ja: "シャドーチャージ" },
			cost: [],
			effect: { ja: "自分の山札の悪エネルギーを2枚まで選び、自分のポケモンに好きなようにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "そぎおとす" },
			damage: 40,
			cost: ["Darkness", "Darkness"],
			effect: { ja: "相手の手札が6枚以上なら、その手札が5枚になるまで、オモテを見ないでカードを選び、トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698685,
				tcgplayer: 606810,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698685,
				tcgplayer: 606810,
			},
		},
	],
	rarity: "Rare",
	dexId: [461],
}

export default card
