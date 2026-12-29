import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ナックラー" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "絶対に 脱出 不可能な すりばち状の 巣穴を つくって 獲物が 落ちてくるのを 待つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くだく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568674,
				tcgplayer: 601571,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568674,
				tcgplayer: 601571,
			},
		},
	],
	rarity: "Common",
	dexId: [328],
}

export default card
