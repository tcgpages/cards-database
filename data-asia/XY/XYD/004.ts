import { Card } from "../../../interfaces"
import Set from "../XYD"

const card: Card = {
	set: Set,
	name: { ja: "タツベイ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "大空を 飛ぶことを 夢見て 毎日 飛ぶ 練習のために 崖から 飛び降りている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくずつき" },
			damage: "30×",
			cost: ["Fire", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563704,
				tcgplayer: 605192,
			},
		},
	],
	rarity: "None",
	dexId: [371],
}

export default card
