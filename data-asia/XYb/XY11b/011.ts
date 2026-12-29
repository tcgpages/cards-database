import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ヒコザル" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "お腹で 作られた ガスが お尻で 燃えている。 体調が 悪いと 炎が 弱くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひのこ" },
			damage: 30,
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562570,
				tcgplayer: 603272,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562570 },
		},
	],
	rarity: "Common",
	dexId: [390],
}

export default card
