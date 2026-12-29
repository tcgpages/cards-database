import { Card } from "../../../interfaces"
import Set from "../HS"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "耳の 触角で 相手に 触れると 心臓の 音で 体調や 気持ちが わかるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [{ type: "normal" }],
	rarity: "None",
	dexId: [531],
}

export default card
