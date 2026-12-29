import { Card } from "../../../interfaces"
import Set from "../GBR"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "長年 生きた コイキングは 跳ねるだけで 山をも 越えるが 技の威力は 弱いまま。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "びちびちラッシュ" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604864,
				cardmarket: 568958,
			},
		},
	],
	rarity: "None",
	dexId: [129],
}

export default card
