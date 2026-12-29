import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Kenkichi Toyama",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],
	stage: "Basic",
	level: 39,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "さいごのねがい" },
			effect: { ja: "相手の番に、ワザのダメージで、このポケモンの残りHPがなくなったとき、1回使える。自分の山札の好きなカードを1枚、手札に加える。その後、山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "リフレイン" },
			cost: [],
			effect: { ja: "自分のバトル場の横に「サポーター」があるなら、そのカードの効果を、このワザの効果として使う。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 20,
			cost: ["Metal"],
			effect: { ja: "このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678146,
				tcgplayer: 607179,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678146 },
		},
	],
	rarity: "Holo Rare",
	dexId: [385],
}

export default card
