import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ヒートロトム" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "ヒートシフト" },
			effect: { ja: "自分の番に1回使える。この番の終わりまで、このポケモンのタイプは炎タイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "あたためる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の炎エネルギーを1枚、自分のベンチポケモンにつける。その後、山札を切る。" },
		},
		{
			name: { ja: "ねつでこがす" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+20" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678111,
				tcgplayer: 607230,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678111 },
		},
	],
	rarity: "Uncommon",
	dexId: [479],
}

export default card
