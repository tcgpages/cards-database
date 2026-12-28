import { Card } from "../../../interfaces"
import Set from "../Pt1"

const card: Card = {
	set: Set,
	name: { ja: "パルキアG" },
	illustrator: "Yusuke Ishikawa",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	level: 78,

	attacks: [
		{
			name: { ja: "スプラッシュターン" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
		{
			name: { ja: "パールブレス" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678618,
				tcgplayer: 607057,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678618,
				tcgplayer: 607057,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [484],
	suffix: "SP",
}

export default card
