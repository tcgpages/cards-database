import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "デカグース" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "獲物の 痕跡を みつけると 粘り強く その場に 張り込むが 日暮れには うつらうつら している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤングース" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "れんぞくずつき" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561357,
				tcgplayer: 598645,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [735],
}

export default card
