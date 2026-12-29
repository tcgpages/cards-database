import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "なわばりにある おいしい きのみや くだものの なる き には ツメで きずあとを つける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },
	level: 38,

	attacks: [
		{
			name: { ja: "ふきげん" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手をこんらんにする。次の相手の番、相手が使うワザの、バトルポケモンに与えるダメージは、すべて「+60」される。" },
		},
		{
			name: { ja: "まもりのツメ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: {
				ja: "自分のベンチに「ヒメグマ」がいるなら、20ダメージを追加。ベンチの「ヒメグマ」にダメージカウンターがのっているなら、さらに20ダメージを追加し、そのダメージカウンターをすべてとる。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699087,
				tcgplayer: 605838,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699087,
				tcgplayer: 605838,
			},
		},
	],
	rarity: "Rare",
	dexId: [217],
}

export default card
