import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "耳の 触角で 相手に 触れると 心臓の 音で 体調や 気持ちが わかるのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちのわ" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 604669 },
		},
	],
	rarity: "None",
	dexId: [531],
}

export default card
