import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "幾何学的な ボディーから 宇宙生物 ではないかと 地元では 疑われている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },
	level: 28,

	abilities: [
		{
			type: "Ability",
			name: { ja: "うちゅうビーコン" },
			effect: {
				ja: "自分の手札を1枚選び、トラッシュする。その後、自分のトラッシュから基本エネルギーを2枚選び、相手に見せてから、手札に加える。（このカードの効果でトラッシュしたエネルギーは選べない。）この特性は、自分の番に1回使える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "スターフリーズ" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562485,
				tcgplayer: 606160,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [121],
}

export default card
