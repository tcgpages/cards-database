import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "頭痛で 普段 眠っている 脳細胞が 刺激 されると 不思議な 力が 使える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しょうか" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンについている炎エネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568423,
				tcgplayer: 601624,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568423 },
		},
	],
	rarity: "Common",
	dexId: [54],
}

export default card
