import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ムシャーナ" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "おでこから でる ゆめのけむりは 食べた 夢の 内容によって さまざまな 色に 変わるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ムンナ" },

	attacks: [
		{
			name: { ja: "テレキネシス" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。このワザのダメージは弱点・抵抗力の計算をしない。" },
		},
		{
			name: { ja: "ドリームワルツ" },
			damage: "60+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "このワザは、このポケモンがねむりでも使える。このポケモンがねむりなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568620,
				tcgplayer: 601602,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568620,
				tcgplayer: 601602,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [518],
}

export default card
