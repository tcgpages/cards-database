import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "オコリザル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "いつも 猛烈に 怒っており 逃げても 逃げても どこまでも 追いかけてくる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マンキー" },

	attacks: [
		{
			name: { ja: "いばる" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "きあいなげ" },
			damage: "30+",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "相手のバトルポケモンの残りHPが、このポケモンの残りHPより多いなら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562584,
				tcgplayer: 603307,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562584,
				tcgplayer: 603307,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [57],
}

export default card
