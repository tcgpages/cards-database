import { Card } from "../../../interfaces"
import Set from "../SMM"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "光るものに 目が ない。 お宝を 求めて 宝石を ため込む ガバイトの 巣に 忍び込むことも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564675,
				tcgplayer: 596343,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [198],
}

export default card
