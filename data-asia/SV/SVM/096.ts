import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ミルタンク" },
	illustrator: "Keisin",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "栄養満点の ミルクを 出すことから 古くから 人間と ポケモンの 暮らしを 支えてきた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "モーモーローリング" },
			damage: 100,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このワザは、前の自分の番に、このポケモンが「ころがる」を使っていなければ使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801339,
				tcgplayer: 630250,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [241],
}

export default card
