import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "メグロコ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "体温を さげないように 砂漠の 熱い 砂に 潜り 隠れながら 生活 している。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
		{
			name: { ja: "れんぞくどつき" },
			damage: "30×",
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567933 },
		},
	],
	rarity: "None",
	dexId: [551],
}

export default card
