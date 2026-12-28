import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヌイコグマ" },
	illustrator: "ryoma uratsuka",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ふわふわの 毛並みは 触り心地が  抜群だが うかつに 手を だすと  手痛い 反撃を 受けてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっしん" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "このポケモンにも10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801357,
				tcgplayer: 630268,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [759],
}

export default card
