import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ライコウEX" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 170,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "かみなりのキバ" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ボルテージアロー" },
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、相手のポケモン1匹に、100ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569258,
				tcgplayer: 601409,
			},
		},
	],
	rarity: "Rare",
	dexId: [243],
}

export default card
