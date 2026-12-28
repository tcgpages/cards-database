import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ディアルガ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "時間を 操る 力を 持つ。 シンオウ地方では 神様と 呼ばれ 神話に 登場する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クロックバック" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから鋼エネルギーを2枚まで選び、自分のポケモン1匹につける。" },
		},
		{
			name: { ja: "はかいのせんこう" },
			damage: 130,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571930 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [483],
}

export default card
