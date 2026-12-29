import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "マグマッグ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "火山地帯に 多く 発生。 暖かい ところを 探して のろのろ はいずり回っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564501,
				tcgplayer: 603089,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564501,
				tcgplayer: 603089,
			},
		},
	],
	rarity: "Common",
	dexId: [218],
}

export default card
