import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマルex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ダブルタイプ" },
			effect: { ja: "このポケモンは、場にいるかぎり雷と鋼の2つのタイプになる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぜんりょくニードル" },
			damage: 180,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンの「ぜんりょくニードル」のダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735224 },
		},
	],
	regulationMark: "J",
	rarity: "Double rare",
	dexId: [777],
}

export default card
