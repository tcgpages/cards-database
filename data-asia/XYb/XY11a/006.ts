import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "親の あとを 追いかけるうちに 強靭な 足腰になる。 １日中 野山を 駆け回る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もどりび" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから炎エネルギーを2枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ひだね" },
			damage: 10,
			cost: ["Fire"],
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
				cardmarket: 562624,
				tcgplayer: 603240,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562624 },
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card
