import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ウツドン" },
	illustrator: "IKEDA Saki",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "まず 毒の粉を 吐き 相手の 動きを 止めてしまってから 溶解液で とどめを 刺す。" },
	stage: "Stage1",
	evolveFrom: { ja: "マダツボミ" },

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 60,
			cost: ["Grass", "Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735167 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [70],
}

export default card
