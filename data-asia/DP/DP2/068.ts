import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "チリーン" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "なきごえで くうきを しんどうさせ あいてを ふきとばす。7しゅるいの こえで なかまと かいわする。" },
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "よびこみ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。自分の進化前に「リーシャン」のカードがあるなら、さらに2枚引く。" },
		},
		{
			name: { ja: "あやしいすずのね" },
			damage: 20,
			cost: ["Psychic"],
			effect: { ja: "相手が「たねポケモン」なら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699062,
				tcgplayer: 605822,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699062,
				tcgplayer: 605822,
			},
		},
	],
	rarity: "Rare",
	dexId: [358],
}

export default card
