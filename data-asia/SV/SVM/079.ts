import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "エクスレッグ" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 120,
	types: ["Darkness"],

	description: { ja: "畳まれた 第３の脚を 使う 決戦モードは 体の 負担が 大きいため 長くは 続かない。" },
	stage: "Stage1",
	evolveFrom: { ja: "マメバッタ" },

	attacks: [
		{
			name: { ja: "ローキック" },
			damage: 60,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801322,
				tcgplayer: 630233,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [920],
}

export default card
