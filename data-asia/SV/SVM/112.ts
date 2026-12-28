import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "オンバット" },
	illustrator: "Masako Tomii",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "音波の 周波数を 自在に 変える。 最大 ２０万ヘルツの 超音波を 出すことができる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801355,
				tcgplayer: 630266,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [714],
}

export default card
