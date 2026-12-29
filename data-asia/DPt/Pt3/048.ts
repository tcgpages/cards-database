import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "リーシャン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 7,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「チリーン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "すずのね" },
			cost: [],
			effect: { ja: "相手のトラッシュの「サポーター」を1枚選び、そのカードの効果を、このワザの効果として使う。（選んだカードは、トラッシュにおいたまま。）" },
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
				cardmarket: 677598,
				tcgplayer: 607375,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677598 },
		},
	],
	rarity: "Common",
	dexId: [433],
}

export default card
