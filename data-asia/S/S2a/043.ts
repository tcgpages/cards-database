import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ソルロック" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "体を 回転 させると 太陽の ような 光を 放ち 敵の 目を 眩ませる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "レジストシェード" },
			effect: { ja: "自分の場に「ルナトーン」がいるなら、相手のポケモン全員の抵抗力は、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570316 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [338],
}

export default card
