import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "かみなりぐもの なかに いると いわれる でんせつの ポケモン。 カミナリを じざいに あやつる。" },
	stage: "Basic",
	level: 45,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ライトニングボルト" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。コインを1回投げオモテなら、相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "らくらい" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分のポケモン1匹にも、弱点・抵抗力に関係なく、40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698686,
				tcgplayer: 606814,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698686,
				tcgplayer: 606814,
			},
		},
	],
	rarity: "Rare",
	dexId: [145],
}

export default card
