import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "お腹の 袋に 我が子を 入れて 守る。 子どもを 傷つけた者は 絶対に 許さず 叩きのめす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おやこラッシュ" },
			damage: "40×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564730 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [115],
}

export default card
