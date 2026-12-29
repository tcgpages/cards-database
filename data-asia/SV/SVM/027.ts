import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Natsumi Yoshida",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "いつも ボーッとしていて なにを 考えているか わからない。 尻尾で エサを 釣るのが 得意。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 10,
			cost: ["Water"],
		},
		{
			name: { ja: "しっぽではたく" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 801254 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [79],
}

export default card
