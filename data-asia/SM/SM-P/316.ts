import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "nagimiso",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "光るものに 目が ない。 お宝を 求めて 宝石を ため込む ガバイトの 巣に 忍び込むことも。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Darkness"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、そのカードのオモテを見てから、相手の山札にもどして切る。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598393,
				cardmarket: 470139,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [198],
}

export default card
