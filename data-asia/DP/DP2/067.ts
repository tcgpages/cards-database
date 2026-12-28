import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "リーシャン" },
	illustrator: "Emi Yoshida",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "のどの おくで まるい たまを ふるわせて なきごえを だす。 ふわりと はずんで いどうする。" },
	stage: "Basic",
	level: 6,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ベイビィしんか" },
			effect: { ja: "自分の番に1回使える。自分の手札の「チリーン」を1枚、このポケモンの上にのせ、進化させる。そのとき、このポケモンのダメージカウンターをすべてとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "まねきのすず" },
			cost: [],
			effect: { ja: "自分の山札の「サポーター」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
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
				cardmarket: 699061,
				tcgplayer: 605866,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699061,
				tcgplayer: 605866,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [433],
}

export default card
