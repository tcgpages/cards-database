import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "正体 不明の 生き物。 いやな音を だしたり 突然 自爆する ことも あるという。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "れんぞくころがり" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562493,
				tcgplayer: 606171,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
