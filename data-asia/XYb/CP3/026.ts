import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "ニンフィアEX" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 170,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ドレスアップ" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンに「ポケモンのどうぐ」がついているなら、30ダメージを追加。" },
		},
		{
			name: { ja: "プレシャスリボン" },
			damage: 100,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンについている妖エネルギーを1個選び、ベンチポケモンにつけ替える。その後、つけ替えたポケモンのHPを「50」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563141,
				tcgplayer: 605480,
			},
		},
	],
	rarity: "Double rare",
	dexId: [700],
}

export default card
