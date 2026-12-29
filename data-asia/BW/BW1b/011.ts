import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ミジュマル" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "お腹の ホタチは ツメと 同じ 成分で できている。 お腹から 外して 小刀として 使う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "シェルブレード" },
			damage: "20+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569926,
				tcgplayer: 600867,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569926,
				tcgplayer: 600867,
			},
		},
	],
	rarity: "Common",
	dexId: [501],
}

export default card
