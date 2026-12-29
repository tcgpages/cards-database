import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオー" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 180,
	types: ["Water"],

	description: { ja: "もっとも おおきい ポケモン。 むれで いっせいに ジャンプして えものを おいこんで とらえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホエルコ" },

	attacks: [
		{
			name: { ja: "みずにもぐる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテが出るたび、このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "まるのみ" },
			damage: "50+",
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "このポケモンの残りHPより、相手のバトルポケモンの残りHPが少ないなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668808,
				tcgplayer: 608399,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668808 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668808 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668808 },
		},
	],
	rarity: "Rare",
	dexId: [321],
}

export default card
