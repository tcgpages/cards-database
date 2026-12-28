import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "マニューラG" },
	illustrator: "Makoto Imai",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",
	level: 48,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: [],
			effect: { ja: "自分の山札のSPの「たねポケモン」を2枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "チームアタック" },
			damage: "10+",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "自分の場のSPポケモンの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678655,
				tcgplayer: 607061,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678655,
				tcgplayer: 607061,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [461],
	suffix: "SP",
}

export default card
