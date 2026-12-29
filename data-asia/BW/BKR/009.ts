import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "ラッキー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "傷ついた ポケモンや 人がいると 栄養満点の タマゴを生み 分け与える 優しい ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604694,
				cardmarket: 569391,
			},
		},
	],
	rarity: "None",
	dexId: [113],
}

export default card
