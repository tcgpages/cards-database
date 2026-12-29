import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アマカジ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "体から 漏れ出す 果実の 甘い においが 鳥ポケモンの 食欲を 激しく 刺激する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こうごうせい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から草エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "はねまわる" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570279 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [761],
}

export default card
