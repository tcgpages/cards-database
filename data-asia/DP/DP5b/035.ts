import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "バルキー" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "けんかっぱやいことで ゆうめい。 じぶんよりも おおきな あいてに いどみかかるので きずが たえない。" },
	stage: "Basic",
	level: 10,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: {
				ja: "自分の番に1回使える。自分の手札の「サワムラー」「エビワラー」「カポエラー」のうち1枚を、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "こんじょういっぱつ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "相手が進化しているなら、20ダメージを追加し、自分にも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698395,
				tcgplayer: 607008,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698395,
				tcgplayer: 607008,
			},
		},
	],
	rarity: "Common",
	dexId: [236],
}

export default card
