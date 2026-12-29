import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ラッタ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "意外と 凶暴な ポケモン。 長く 伸びた キバは 分厚い コンクリートも 簡単に 削る。" },
	stage: "Stage1",
	evolveFrom: { ja: "コラッタ" },

	attacks: [
		{
			name: { ja: "かじりとる" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
		{
			name: { ja: "いかりのまえば" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンの残りHPが「10」になるように、ダメカンをのせる。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568729,
				tcgplayer: 601604,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568729,
				tcgplayer: 601604,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [20],
}

export default card
