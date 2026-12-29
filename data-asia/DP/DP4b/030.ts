import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "パチリス" },
	illustrator: "Hironobu Yoshida",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「たねポケモン」を3枚まで選び、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "スマッシュショート" },
			damage: "10+",
			cost: ["Colorless"],
			effect: {
				ja: "相手に「ポケモンのどうぐ」がついているなら、30ダメージを追加し、その「ポケモンのどうぐ」をトラッシュ。トラッシュした場合、相手の手札を見て、同じ名前の「ポケモンのどうぐ」があれば、それらをすべてトラッシュ。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698620,
				tcgplayer: 606861,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698620,
				tcgplayer: 606861,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [417],
}

export default card
