import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "ケルディオ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 110,
	types: ["Water"],

	description: { ja: "覚悟を 決めることで 全身に  力が みなぎって 素早くなり  飛び跳ねると 残像が みえる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ラインフォース" },
			damage: "10+",
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 744981,
				tcgplayer: 589041,
			},
		},
	],
	regulationMark: "F",
	rarity: "None",
	dexId: [647],
}

export default card
